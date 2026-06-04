import { JobRepository } from "../repositories/index.ts";
import { classifyQueueFailure } from "./failures.ts";
import { validateQueueJob } from "./validation.ts";
import type { QueueBatchResult, QueueJobEnvelope, QueueMessageResult } from "./types.ts";

type QueueMessageLike = {
  id?: string;
  body: unknown;
  ack: () => void;
  retry: () => void;
};

type QueueBatchLike = {
  queue: string;
  messages: readonly QueueMessageLike[];
};

function getMessageId(message: QueueMessageLike, index: number): string {
  return message.id ?? `message_${index}`;
}

function receiptTypeForJob(job: QueueJobEnvelope): "extraction" | "transform" | "embedding" | "snapshot" | "delivery" {
  switch (job.job_type) {
    case "feed.refresh":
    case "source.extract":
      return "extraction";
    case "item.enrich":
      return "transform";
    case "item.embed":
      return "embedding";
    case "snapshot.rebuild":
      return "snapshot";
    case "webhook.deliver":
      return "delivery";
  }
}

async function persistAcceptedJob(env: Env, queue: string, job: QueueJobEnvelope): Promise<void> {
  const repository = new JobRepository(env.DB);
  await repository.createRefreshJob({
    id: job.job_id,
    tenantId: job.tenant_id,
    feedId: job.feed_id,
    queueName: queue,
    idempotencyKey: job.idempotency_key,
    payload: job,
  });
  await repository.recordReceipt({
    tenantId: job.tenant_id,
    feedId: job.feed_id,
    refreshRunId: null,
    receiptType: receiptTypeForJob(job),
    status: "pending",
    body: {
      queue,
      job_id: job.job_id,
      job_type: job.job_type,
      idempotency_key: job.idempotency_key,
    },
  });
}

export async function handleQueueBatch(batch: QueueBatchLike, env: Env): Promise<QueueBatchResult> {
  const results: QueueMessageResult[] = [];

  for (const [index, message] of batch.messages.entries()) {
    const messageId = getMessageId(message, index);
    const validation = validateQueueJob(message.body);

    if (!validation.ok) {
      message.ack();
      results.push({
        message_id: messageId,
        action: "ack",
        job_type: "unknown",
        status: "invalid",
        error_code: "queue_validation_failed",
      });
      continue;
    }

    try {
      await persistAcceptedJob(env, batch.queue, validation.job);
      message.ack();
      results.push({
        message_id: messageId,
        action: "ack",
        job_type: validation.job.job_type,
        status: "accepted",
      });
    } catch (error) {
      const failure = classifyQueueFailure(error);
      if (failure.class === "retryable") {
        message.retry();
        results.push({
          message_id: messageId,
          action: "retry",
          job_type: validation.job.job_type,
          status: "retryable_failure",
          error_code: failure.error_code,
        });
        continue;
      }

      message.ack();
      results.push({
        message_id: messageId,
        action: "ack",
        job_type: validation.job.job_type,
        status:
          failure.class === "duplicate"
            ? "duplicate"
            : failure.class === "operator_action_required"
              ? "operator_action_required"
              : "terminal_failure",
        error_code: failure.error_code,
      });
    }
  }

  return {
    ok: true,
    queue: batch.queue,
    accepted: results.filter((result) => result.status === "accepted").length,
    invalid: results.filter((result) => result.status === "invalid").length,
    duplicates: results.filter((result) => result.status === "duplicate").length,
    retried: results.filter((result) => result.action === "retry").length,
    terminal: results.filter((result) => result.status === "terminal_failure").length,
    operator_action_required: results.filter((result) => result.status === "operator_action_required").length,
    results,
  };
}

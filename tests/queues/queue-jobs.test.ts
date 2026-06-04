import assert from "node:assert/strict";
import { test } from "node:test";
import { RepositoryError } from "../../worker/repositories/index.ts";
import {
  buildIdempotencyKey,
  classifyQueueFailure,
  createInvalidQueueJob,
  createItemEmbedJob,
  createItemEnrichJob,
  createRefreshFeedJob,
  createSnapshotRebuildJob,
  createSourceExtractJob,
  createWebhookDeliveryJob,
  handleQueueBatch,
  validateQueueJob,
} from "../../worker/queues/index.ts";
import { JobRepository, seedFeed, seedTenant } from "../../worker/repositories/index.ts";
import { createTestDb } from "../support/sqlite-d1.ts";

class TestMessage {
  id: string;
  body: unknown;
  acked = false;
  retried = false;

  constructor(id: string, body: unknown) {
    this.id = id;
    this.body = body;
  }

  ack(): void {
    this.acked = true;
  }

  retry(): void {
    this.retried = true;
  }
}

test("queue fixtures validate against stable schema", () => {
  const fixtures = [
    createRefreshFeedJob({ createdAt: "2026-06-05T10:00:00.000Z" }),
    createSourceExtractJob({ createdAt: "2026-06-05T10:00:00.000Z" }),
    createItemEnrichJob({ createdAt: "2026-06-05T10:00:00.000Z" }),
    createItemEmbedJob({ createdAt: "2026-06-05T10:00:00.000Z" }),
    createSnapshotRebuildJob({ createdAt: "2026-06-05T10:00:00.000Z" }),
    createWebhookDeliveryJob({ createdAt: "2026-06-05T10:00:00.000Z" }),
  ];

  for (const fixture of fixtures) {
    const result = validateQueueJob(fixture);
    assert.equal(result.ok, true, fixture.job_type);
  }

  const invalid = validateQueueJob(createInvalidQueueJob());
  assert.equal(invalid.ok, false);
  assert.match(JSON.stringify(invalid), /job_id|idempotency_key|payload\.source_id/);
});

test("idempotency keys are deterministic by feed, type, scope, and bucket", () => {
  const key = buildIdempotencyKey({
    feedId: "feed_001",
    jobType: "source.extract",
    scope: "src_001",
    bucket: "2026-06-05T10:00",
  });

  assert.equal(key, "feed_001:source.extract:src_001:2026-06-05T10:00");
});

test("failure classification separates retry, duplicate, terminal, and operator cases", () => {
  assert.deepEqual(classifyQueueFailure(new Error("network timeout")), {
    class: "retryable",
    error_code: "retryable_runtime_failure",
    message: "network timeout",
  });
  assert.deepEqual(classifyQueueFailure(new Error("UNIQUE constraint failed: refresh_jobs.idempotency_key")), {
    class: "duplicate",
    error_code: "idempotency_duplicate",
    message: "UNIQUE constraint failed: refresh_jobs.idempotency_key",
  });
  assert.equal(classifyQueueFailure(new RepositoryError("limit_exceeded", "limit")).class, "terminal");
  assert.equal(classifyQueueFailure(new RepositoryError("not_found", "missing")).class, "operator_action_required");
});

test("queue handler accepts valid jobs, acks malformed poison messages, and acks duplicates", async () => {
  const db = createTestDb();
  const tenant = await seedTenant(db);
  const feed = await seedFeed(db, tenant.id);
  const env = { DB: db } as Env;

  const validJob = createRefreshFeedJob({
    tenantId: tenant.id,
    feedId: feed.id,
    createdAt: "2026-06-05T10:00:00.000Z",
  });
  const valid = new TestMessage("msg_valid", validJob);
  const invalid = new TestMessage("msg_invalid", createInvalidQueueJob());
  const duplicate = new TestMessage("msg_duplicate", validJob);

  const firstBatch = await handleQueueBatch({ queue: "feed-refresh", messages: [valid, invalid] }, env);
  const secondBatch = await handleQueueBatch({ queue: "feed-refresh", messages: [duplicate] }, env);
  const repository = new JobRepository(db);
  const attempted = await repository.recordJobAttempt({ jobId: validJob.job_id, status: "running" });

  assert.equal(firstBatch.accepted, 1);
  assert.equal(firstBatch.invalid, 1);
  assert.equal(secondBatch.duplicates, 1);
  assert.equal(valid.acked, true);
  assert.equal(invalid.acked, true);
  assert.equal(duplicate.acked, true);
  assert.equal(valid.retried, false);
  assert.equal(invalid.retried, false);
  assert.equal(attempted.attempt, 1);
});

test("queue handler marks missing feed work as operator-actionable instead of retrying forever", async () => {
  const db = createTestDb();
  const tenant = await seedTenant(db);
  const env = { DB: db } as Env;
  const job = createSourceExtractJob({
    tenantId: tenant.id,
    feedId: "feed_missing",
    createdAt: "2026-06-05T10:00:00.000Z",
  });
  const message = new TestMessage("msg_missing_feed", job);

  const batch = await handleQueueBatch({ queue: "feed-refresh", messages: [message] }, env);

  assert.equal(batch.operator_action_required, 1);
  assert.equal(message.acked, true);
  assert.equal(message.retried, false);
});

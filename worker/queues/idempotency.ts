import type { QueueJobEnvelope, QueueJobType } from "./types.ts";

type IdempotencyInput = {
  jobType: QueueJobType;
  feedId: string;
  scope: string;
  bucket: string;
};

export function buildIdempotencyKey(input: IdempotencyInput): string {
  return `${input.feedId}:${input.jobType}:${input.scope}:${input.bucket}`;
}

export function getJobIdempotencyScope(job: QueueJobEnvelope): string {
  switch (job.job_type) {
    case "feed.refresh":
      return String(job.payload.trigger ?? "unknown");
    case "source.extract":
      return String(job.payload.source_id ?? "unknown");
    case "item.enrich":
    case "item.embed":
      return String(job.payload.item_id ?? "unknown");
    case "snapshot.rebuild":
      return Array.isArray(job.payload.formats) ? job.payload.formats.join(",") : "unknown";
    case "webhook.deliver":
      return String(job.payload.event_id ?? "unknown");
  }
}

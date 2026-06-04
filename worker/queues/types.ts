export const QUEUE_SCHEMA_VERSION = "v1" as const;

export const queueJobTypes = [
  "feed.refresh",
  "source.extract",
  "item.enrich",
  "item.embed",
  "snapshot.rebuild",
  "webhook.deliver",
] as const;

export type QueueJobType = (typeof queueJobTypes)[number];

export type QueueJobEnvelope<TPayload extends Record<string, unknown> = Record<string, unknown>> = {
  schema_version: typeof QUEUE_SCHEMA_VERSION;
  job_id: string;
  job_type: QueueJobType;
  tenant_id: string;
  feed_id: string;
  idempotency_key: string;
  attempt: number;
  created_at: string;
  payload: TPayload;
};

export type FeedRefreshPayload = {
  trigger: "manual" | "scheduled" | "scaffold_approval" | "api";
  requested_at: string;
};

export type SourceExtractPayload = {
  source_id: string;
  source_url: string;
  extraction_hint?: "rss" | "atom" | "static_html" | "browser_rendered" | "manual";
};

export type ItemEnrichPayload = {
  item_id: string;
  providers: Array<"summary" | "tags">;
};

export type ItemEmbedPayload = {
  item_id: string;
  model: string;
};

export type SnapshotRebuildPayload = {
  formats: Array<"rss" | "json" | "ndjson_index" | "widget_html" | "widget_js">;
};

export type WebhookDeliverPayload = {
  webhook_id: string;
  event_id: string;
  event_type: string;
};

export type QueueValidationIssue = {
  path: string;
  code: "missing" | "invalid";
  message: string;
};

export type QueueValidationResult =
  | { ok: true; job: QueueJobEnvelope }
  | { ok: false; issues: QueueValidationIssue[] };

export type QueueMessageResult = {
  message_id: string;
  action: "ack" | "retry";
  job_type: QueueJobType | "unknown";
  status: "accepted" | "duplicate" | "invalid" | "retryable_failure" | "terminal_failure" | "operator_action_required";
  error_code?: string;
};

export type QueueBatchResult = {
  ok: true;
  queue: string;
  accepted: number;
  invalid: number;
  duplicates: number;
  retried: number;
  terminal: number;
  operator_action_required: number;
  results: QueueMessageResult[];
};

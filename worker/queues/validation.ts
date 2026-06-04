import { QUEUE_SCHEMA_VERSION, queueJobTypes, type QueueJobEnvelope, type QueueValidationIssue, type QueueValidationResult } from "./types.ts";

const allowedJobTypes = new Set<string>(queueJobTypes);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireString(record: Record<string, unknown>, key: string, issues: QueueValidationIssue[]): void {
  if (typeof record[key] !== "string" || String(record[key]).trim() === "") {
    issues.push({
      path: key,
      code: record[key] === undefined ? "missing" : "invalid",
      message: `${key} must be a non-empty string.`,
    });
  }
}

function requireNumber(record: Record<string, unknown>, key: string, issues: QueueValidationIssue[]): void {
  if (typeof record[key] !== "number" || !Number.isInteger(record[key]) || Number(record[key]) < 0) {
    issues.push({
      path: key,
      code: record[key] === undefined ? "missing" : "invalid",
      message: `${key} must be a non-negative integer.`,
    });
  }
}

function requireStringArray(record: Record<string, unknown>, key: string, issues: QueueValidationIssue[]): void {
  const value = record[key];
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || item.trim() === "")) {
    issues.push({
      path: key,
      code: value === undefined ? "missing" : "invalid",
      message: `${key} must be an array of non-empty strings.`,
    });
  }
}

function validatePayload(jobType: string, payload: unknown): QueueValidationIssue[] {
  const issues: QueueValidationIssue[] = [];
  if (!isRecord(payload)) {
    return [{ path: "payload", code: "invalid", message: "payload must be an object." }];
  }

  switch (jobType) {
    case "feed.refresh":
      requireString(payload, "trigger", issues);
      requireString(payload, "requested_at", issues);
      break;
    case "source.extract":
      requireString(payload, "source_id", issues);
      requireString(payload, "source_url", issues);
      break;
    case "item.enrich":
      requireString(payload, "item_id", issues);
      requireStringArray(payload, "providers", issues);
      break;
    case "item.embed":
      requireString(payload, "item_id", issues);
      requireString(payload, "model", issues);
      break;
    case "snapshot.rebuild":
      requireStringArray(payload, "formats", issues);
      break;
    case "webhook.deliver":
      requireString(payload, "webhook_id", issues);
      requireString(payload, "event_id", issues);
      requireString(payload, "event_type", issues);
      break;
    default:
      issues.push({ path: "job_type", code: "invalid", message: "job_type is not supported." });
      break;
  }

  return issues.map((issue) => ({
    ...issue,
    path: issue.path === "payload" || issue.path === "job_type" ? issue.path : `payload.${issue.path}`,
  }));
}

export function validateQueueJob(value: unknown): QueueValidationResult {
  const issues: QueueValidationIssue[] = [];

  if (!isRecord(value)) {
    return {
      ok: false,
      issues: [{ path: "$", code: "invalid", message: "Queue message body must be an object." }],
    };
  }

  requireString(value, "schema_version", issues);
  requireString(value, "job_id", issues);
  requireString(value, "job_type", issues);
  requireString(value, "tenant_id", issues);
  requireString(value, "feed_id", issues);
  requireString(value, "idempotency_key", issues);
  requireNumber(value, "attempt", issues);
  requireString(value, "created_at", issues);

  if (value.schema_version !== QUEUE_SCHEMA_VERSION) {
    issues.push({
      path: "schema_version",
      code: "invalid",
      message: `schema_version must be ${QUEUE_SCHEMA_VERSION}.`,
    });
  }

  if (typeof value.job_type === "string" && !allowedJobTypes.has(value.job_type)) {
    issues.push({
      path: "job_type",
      code: "invalid",
      message: "job_type is not supported.",
    });
  }

  issues.push(...validatePayload(String(value.job_type), value.payload));

  if (issues.length > 0) {
    return { ok: false, issues };
  }

  return { ok: true, job: value as QueueJobEnvelope };
}

import { RepositoryError } from "../db/errors.ts";

export type QueueFailureClass = "retryable" | "terminal" | "operator_action_required" | "duplicate";

export type ClassifiedQueueFailure = {
  class: QueueFailureClass;
  error_code: string;
  message: string;
};

export function classifyQueueFailure(error: unknown): ClassifiedQueueFailure {
  const message = error instanceof Error ? error.message : "Unknown queue failure.";

  if (error instanceof RepositoryError) {
    if (error.code === "limit_exceeded" || error.code === "invalid_input") {
      return { class: "terminal", error_code: error.code, message };
    }
    if (error.code === "not_found" || error.code === "tenant_forbidden") {
      return { class: "operator_action_required", error_code: error.code, message };
    }
    return { class: "terminal", error_code: error.code, message };
  }

  if (/UNIQUE constraint failed: refresh_jobs\.idempotency_key|idempotency_key/i.test(message)) {
    return { class: "duplicate", error_code: "idempotency_duplicate", message };
  }

  if (/timeout|network|temporar|rate.?limit|429|503|502|504/i.test(message)) {
    return { class: "retryable", error_code: "retryable_runtime_failure", message };
  }

  return { class: "terminal", error_code: "terminal_runtime_failure", message };
}

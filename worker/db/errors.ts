export type RepositoryErrorCode =
  | "conflict"
  | "invalid_input"
  | "limit_exceeded"
  | "not_found"
  | "tenant_forbidden";

export class RepositoryError extends Error {
  code: RepositoryErrorCode;
  details: Record<string, unknown>;

  constructor(code: RepositoryErrorCode, message: string, details: Record<string, unknown> = {}) {
    super(message);
    this.name = "RepositoryError";
    this.code = code;
    this.details = details;
  }
}

export function notFound(entity: string, details: Record<string, unknown> = {}): RepositoryError {
  return new RepositoryError("not_found", `${entity} not found.`, details);
}

export function limitExceeded(message: string, details: Record<string, unknown> = {}): RepositoryError {
  return new RepositoryError("limit_exceeded", message, details);
}

export function invalidInput(message: string, details: Record<string, unknown> = {}): RepositoryError {
  return new RepositoryError("invalid_input", message, details);
}

import { createInvalidQueueJob, createRefreshFeedJob } from "./fixtures.ts";
import { validateQueueJob } from "./validation.ts";

export function getQueueSmokePayload() {
  const valid = validateQueueJob(createRefreshFeedJob({ createdAt: "2026-06-05T10:00:00.000Z" }));
  const invalid = validateQueueJob(createInvalidQueueJob());

  return {
    ok: valid.ok === true && invalid.ok === false,
    valid,
    invalid,
  };
}

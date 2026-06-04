import { isoNow, type IdPrefix } from "../db/id.ts";
import { buildIdempotencyKey } from "./idempotency.ts";
import { QUEUE_SCHEMA_VERSION, type QueueJobEnvelope, type QueueJobType } from "./types.ts";

type FixtureOptions = {
  tenantId?: string;
  feedId?: string;
  createdAt?: string;
};

const fixtureDefaults = {
  tenantId: "ten_fixture_001",
  feedId: "feed_fixture_001",
};

let fixtureCounter = 0;

function nextFixtureId(prefix: IdPrefix): string {
  fixtureCounter += 1;
  return `${prefix}_fixture_${String(fixtureCounter).padStart(3, "0")}`;
}

function baseJob<TPayload extends Record<string, unknown>>(
  jobType: QueueJobType,
  payload: TPayload,
  options: FixtureOptions & { scope: string; bucket?: string } = { scope: "default" },
): QueueJobEnvelope<TPayload> {
  const tenantId = options.tenantId ?? fixtureDefaults.tenantId;
  const feedId = options.feedId ?? fixtureDefaults.feedId;
  const createdAt = options.createdAt ?? isoNow();
  const bucket = options.bucket ?? createdAt.slice(0, 16);

  return {
    schema_version: QUEUE_SCHEMA_VERSION,
    job_id: nextFixtureId("job"),
    job_type: jobType,
    tenant_id: tenantId,
    feed_id: feedId,
    idempotency_key: buildIdempotencyKey({ jobType, feedId, scope: options.scope, bucket }),
    attempt: 0,
    created_at: createdAt,
    payload,
  };
}

export function createRefreshFeedJob(options: FixtureOptions & { trigger?: "manual" | "scheduled" | "scaffold_approval" | "api" } = {}) {
  const trigger = options.trigger ?? "manual";
  return baseJob("feed.refresh", { trigger, requested_at: options.createdAt ?? isoNow() }, { ...options, scope: trigger });
}

export function createSourceExtractJob(options: FixtureOptions & { sourceId?: string; sourceUrl?: string } = {}) {
  const sourceId = options.sourceId ?? "src_fixture_001";
  return baseJob(
    "source.extract",
    { source_id: sourceId, source_url: options.sourceUrl ?? "https://example.com/feed.xml", extraction_hint: "rss" },
    { ...options, scope: sourceId },
  );
}

export function createItemEnrichJob(options: FixtureOptions & { itemId?: string } = {}) {
  const itemId = options.itemId ?? "item_fixture_001";
  return baseJob("item.enrich", { item_id: itemId, providers: ["summary", "tags"] }, { ...options, scope: itemId });
}

export function createItemEmbedJob(options: FixtureOptions & { itemId?: string; model?: string } = {}) {
  const itemId = options.itemId ?? "item_fixture_001";
  return baseJob("item.embed", { item_id: itemId, model: options.model ?? "nvidia/nv-embedqa-e5-v5" }, { ...options, scope: itemId });
}

export function createSnapshotRebuildJob(options: FixtureOptions = {}) {
  return baseJob(
    "snapshot.rebuild",
    { formats: ["rss", "json", "ndjson_index"] },
    { ...options, scope: "rss,json,ndjson_index" },
  );
}

export function createWebhookDeliveryJob(options: FixtureOptions & { webhookId?: string; eventId?: string } = {}) {
  const eventId = options.eventId ?? "evt_fixture_001";
  return baseJob(
    "webhook.deliver",
    { webhook_id: options.webhookId ?? "wh_fixture_001", event_id: eventId, event_type: "item.created" },
    { ...options, scope: eventId },
  );
}

export function createInvalidQueueJob(): Record<string, unknown> {
  return {
    schema_version: QUEUE_SCHEMA_VERSION,
    job_type: "source.extract",
    tenant_id: fixtureDefaults.tenantId,
    feed_id: fixtureDefaults.feedId,
    attempt: -1,
    payload: {},
  };
}

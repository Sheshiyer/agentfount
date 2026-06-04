import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { DatabaseSync } from "node:sqlite";
import {
  ApiKeyRepository,
  DeliveryRepository,
  FeedRepository,
  ItemRepository,
  JobRepository,
  RepositoryError,
  RuleRepository,
  SnapshotRepository,
  SourceRepository,
  TenantRepository,
  TopicRepository,
  deterministicIdFactory,
  fixedNow,
  seedFeed,
  seedSource,
  seedTenant,
  type FeedItem,
} from "../../worker/repositories/index.ts";
import type { Database } from "../../worker/db/query.ts";

class SqliteD1Statement {
  private readonly sqlite: DatabaseSync;
  private readonly sql: string;
  private params: unknown[] = [];

  constructor(sqlite: DatabaseSync, sql: string) {
    this.sqlite = sqlite;
    this.sql = sql;
  }

  bind(...params: unknown[]): this {
    this.params = params;
    return this;
  }

  async first<T>(): Promise<T | null> {
    return (this.sqlite.prepare(this.sql).get(...this.params) as T | undefined) ?? null;
  }

  async all<T>(): Promise<{ results: T[] }> {
    return { results: this.sqlite.prepare(this.sql).all(...this.params) as T[] };
  }

  async run(): Promise<{ success: true; meta: { changes: number; last_row_id: number | bigint } }> {
    const result = this.sqlite.prepare(this.sql).run(...this.params);
    return {
      success: true,
      meta: {
        changes: result.changes,
        last_row_id: result.lastInsertRowid,
      },
    };
  }
}

class SqliteD1Database {
  private readonly sqlite: DatabaseSync;

  constructor(sqlite: DatabaseSync) {
    this.sqlite = sqlite;
  }

  prepare(sql: string): SqliteD1Statement {
    return new SqliteD1Statement(this.sqlite, sql);
  }

  async batch<T = unknown>(statements: Array<{ run: () => Promise<T> }>): Promise<T[]> {
    this.sqlite.exec("BEGIN");
    try {
      const results: T[] = [];
      for (const statement of statements) {
        results.push(await statement.run());
      }
      this.sqlite.exec("COMMIT");
      return results;
    } catch (error) {
      this.sqlite.exec("ROLLBACK");
      throw error;
    }
  }
}

function createTestDb(): Database {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(readFileSync("migrations/0001_initial.sql", "utf8"));
  return new SqliteD1Database(sqlite) as unknown as Database;
}

function repoOptions(seed: string) {
  return {
    idFactory: deterministicIdFactory(seed),
    now: fixedNow("2026-06-05T10:00:00.000Z"),
  };
}

function itemInput(overrides: Partial<Parameters<ItemRepository["upsertCanonicalItem"]>[0]> = {}) {
  return {
    tenantId: "ten_seed_001",
    feedId: "feed_seed_001",
    sourceId: "src_seed_001",
    canonicalUrl: "https://example.com/item-1",
    sourceUrl: "https://example.com/item-1",
    title: "Example item",
    summary: "Summary",
    contentExcerpt: "Excerpt",
    hash: "hash_item_1",
    extractionMethod: "rss" as FeedItem["extraction_method"],
    extractionConfidence: 0.94,
    tags: ["rss", "agent"],
    ...overrides,
  };
}

test("tenant, topic, feed, source, and usage repositories create deterministic beta fixtures", async () => {
  const db = createTestDb();
  const tenant = await seedTenant(db);
  const topicRepository = new TopicRepository(db, repoOptions("topic"));
  const feed = await seedFeed(db);
  const source = await seedSource(db);
  const ruleRepository = new RuleRepository(db, repoOptions("rule"));
  const tenantRepository = new TenantRepository(db, repoOptions("tenant"));

  const topic = await topicRepository.createDraft({
    id: "topic_seed_001",
    tenantId: tenant.id,
    intent: "GPU infrastructure watchlist",
    purpose: "agent_monitoring",
  });
  const rule = await ruleRepository.upsertRule({
    id: "rule_seed_001",
    tenantId: tenant.id,
    feedId: feed.id,
    ruleType: "semantic",
    mode: "include",
    value: "GPU cluster infrastructure",
    threshold: 0.72,
  });
  const usage = await tenantRepository.getUsageSnapshot(tenant.id);

  assert.equal(topic.scaffold_status, "draft");
  assert.equal(feed.slug, "seed-feed");
  assert.equal(source.source_type, "native_rss");
  assert.equal(rule.enabled, 1);
  assert.deepEqual(usage, {
    feed_count: 1,
    source_count: 1,
    active_item_count: 0,
    api_key_count: 0,
    webhook_count: 0,
    widget_count: 0,
  });
});

test("feed repository enforces tenant feed count and refresh cadence beta limits", async () => {
  const db = createTestDb();
  const tenant = await seedTenant(db);
  const feedRepository = new FeedRepository(db, repoOptions("feed"));

  await assert.rejects(
    () =>
      feedRepository.createFeed({
        tenantId: tenant.id,
        name: "Too fast",
        slug: "too-fast",
        refreshCadenceMinutes: 5,
      }),
    (error) => error instanceof RepositoryError && error.code === "limit_exceeded",
  );

  for (let index = 1; index <= 10; index += 1) {
    await feedRepository.createFeed({
      id: `feed_limit_${index}`,
      tenantId: tenant.id,
      name: `Feed ${index}`,
      slug: `feed-${index}`,
      refreshCadenceMinutes: 15,
    });
  }

  await assert.rejects(
    () =>
      feedRepository.createFeed({
        tenantId: tenant.id,
        name: "Feed 11",
        slug: "feed-11",
        refreshCadenceMinutes: 15,
      }),
    (error) => error instanceof RepositoryError && error.code === "limit_exceeded",
  );
});

test("source and item repositories enforce per-feed source and retained item limits", async () => {
  const db = createTestDb();
  const tenant = await seedTenant(db);
  const feed = await seedFeed(db, tenant.id);
  const sourceRepository = new SourceRepository(db, repoOptions("source"));

  for (let index = 1; index <= 5; index += 1) {
    await sourceRepository.addSource({
      id: `src_limit_${index}`,
      tenantId: tenant.id,
      feedId: feed.id,
      url: `https://example.com/${index}.xml`,
      sourceType: "native_rss",
      extractionMethod: "rss",
    });
  }

  await assert.rejects(
    () =>
      sourceRepository.addSource({
        tenantId: tenant.id,
        feedId: feed.id,
        url: "https://example.com/6.xml",
        sourceType: "native_rss",
      }),
    (error) => error instanceof RepositoryError && error.code === "limit_exceeded",
  );

  await db.prepare("UPDATE tenants SET max_retained_items_per_feed = 1 WHERE id = ?").bind(tenant.id).run();

  const itemRepository = new ItemRepository(db, repoOptions("item"));
  const item = await itemRepository.upsertCanonicalItem({
    ...itemInput({
      id: "item_limit_001",
      sourceId: "src_limit_1",
    }),
  });
  assert.equal(item.title, "Example item");

  const updated = await itemRepository.upsertCanonicalItem({
    ...itemInput({
      id: "item_limit_001",
      sourceId: "src_limit_1",
      title: "Updated item",
    }),
  });
  assert.equal(updated.title, "Updated item");

  await assert.rejects(
    () =>
      itemRepository.upsertCanonicalItem({
        ...itemInput({
          id: "item_limit_002",
          canonicalUrl: "https://example.com/item-2",
          sourceUrl: "https://example.com/item-2",
          hash: "hash_item_2",
          sourceId: "src_limit_1",
        }),
      }),
    (error) => error instanceof RepositoryError && error.code === "limit_exceeded",
  );
});

test("snapshot, job, receipt, API key, and delivery repositories persist contract records", async () => {
  const db = createTestDb();
  const tenant = await seedTenant(db);
  const feed = await seedFeed(db, tenant.id);
  const source = await seedSource(db, tenant.id, feed.id);
  const itemRepository = new ItemRepository(db, repoOptions("item"));
  const snapshotRepository = new SnapshotRepository(db, repoOptions("snap"));
  const jobRepository = new JobRepository(db, repoOptions("job"));
  const apiKeyRepository = new ApiKeyRepository(db, repoOptions("key"));
  const deliveryRepository = new DeliveryRepository(db, repoOptions("delivery"));

  const item = await itemRepository.upsertCanonicalItem({
    ...itemInput({
      id: "item_delivery_001",
      sourceId: source.id,
    }),
  });
  const snapshot = await snapshotRepository.putSnapshotRecord({
    id: "snap_seed_001",
    tenantId: tenant.id,
    feedId: feed.id,
    format: "rss",
    r2Key: "feeds/feed_seed_001/snapshots/rss/snap_seed_001",
    etag: "etag_seed",
    itemCount: 1,
  });
  const run = await jobRepository.createRefreshRun({
    id: "run_seed_001",
    tenantId: tenant.id,
    feedId: feed.id,
    trigger: "manual",
  });
  const job = await jobRepository.createRefreshJob({
    id: "job_seed_001",
    tenantId: tenant.id,
    feedId: feed.id,
    queueName: "feed-refresh",
    idempotencyKey: "feed_seed_001:refresh:seed",
    refreshRunId: run.id,
    payload: { feed_id: feed.id },
  });
  const attempted = await jobRepository.recordJobAttempt({ jobId: job.id, status: "running" });
  const receipt = await jobRepository.recordReceipt({
    id: "receipt_seed_001",
    tenantId: tenant.id,
    feedId: feed.id,
    itemId: item.id,
    refreshRunId: run.id,
    receiptType: "extraction",
    status: "verified",
    body: { source_url: item.source_url },
  });
  const token = await apiKeyRepository.createReadToken({
    id: "key_seed_001",
    tenantId: tenant.id,
    feedId: feed.id,
    keyHash: "hash_read_token",
  });
  const webhook = await deliveryRepository.createWebhook({
    id: "wh_seed_001",
    tenantId: tenant.id,
    feedId: feed.id,
    endpointUrl: "https://example.com/webhook",
    signingSecretRef: "secret_ref_seed",
    events: ["item.created"],
  });
  const widget = await deliveryRepository.createWidget({
    id: "widget_seed_001",
    tenantId: tenant.id,
    feedId: feed.id,
    widgetTokenHash: "hash_widget_token",
    layout: "list",
  });

  await snapshotRepository.markSnapshotStale(feed.id);
  const staleSnapshot = await snapshotRepository.getLatestSnapshot({ feedId: feed.id, format: "rss" });
  const revoked = await apiKeyRepository.revokeApiKey({ apiKeyId: token.id, tenantId: tenant.id });

  assert.equal(snapshot.item_count, 1);
  assert.equal(staleSnapshot?.stale, 1);
  assert.equal(attempted.attempt, 1);
  assert.equal(receipt.receipt_type, "extraction");
  assert.equal(revoked.status, "revoked");
  assert.equal(webhook.status, "active");
  assert.equal(widget.layout, "list");
});

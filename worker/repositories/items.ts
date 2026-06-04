import { encodeJsonArray } from "../db/json.ts";
import { limitExceeded, notFound } from "../db/errors.ts";
import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { all, count, first, run, type Database } from "../db/query.ts";
import type { FeedItem, Tenant } from "./types.ts";
import { assertFeedBelongsToTenant, getTenantOrThrow } from "./tenants.ts";

export class ItemRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async upsertCanonicalItem(input: {
    tenantId: string;
    feedId: string;
    sourceId: string;
    canonicalUrl: string;
    sourceUrl: string;
    title: string;
    summary?: string | null;
    contentExcerpt?: string | null;
    author?: string | null;
    imageUrl?: string | null;
    publishedAt?: string | null;
    fetchedAt?: string;
    hash: string;
    status?: FeedItem["status"];
    extractionMethod: FeedItem["extraction_method"];
    extractionConfidence: number;
    relevanceScore?: number | null;
    tags?: string[];
    receiptId?: string | null;
    id?: string;
  }): Promise<FeedItem> {
    const tenant = await getTenantOrThrow(this.db, input.tenantId);
    await assertFeedBelongsToTenant(this.db, input);

    const existing = await first<FeedItem>(
      this.db,
      "SELECT * FROM feed_items WHERE feed_id = ? AND canonical_url = ?",
      [input.feedId, input.canonicalUrl],
    );

    const now = this.now();
    if (existing) {
      await run(
        this.db,
        `UPDATE feed_items
         SET source_id = ?, source_url = ?, title = ?, summary = ?, content_excerpt = ?,
             author = ?, image_url = ?, published_at = ?, fetched_at = ?, hash = ?,
             status = ?, extraction_method = ?, extraction_confidence = ?, relevance_score = ?,
             tags_json = ?, receipt_id = ?, updated_at = ?
         WHERE id = ? AND tenant_id = ?`,
        [
          input.sourceId,
          input.sourceUrl,
          input.title,
          input.summary ?? null,
          input.contentExcerpt ?? null,
          input.author ?? null,
          input.imageUrl ?? null,
          input.publishedAt ?? null,
          input.fetchedAt ?? now,
          input.hash,
          input.status ?? existing.status,
          input.extractionMethod,
          input.extractionConfidence,
          input.relevanceScore ?? null,
          encodeJsonArray(input.tags ?? []),
          input.receiptId ?? null,
          now,
          existing.id,
          input.tenantId,
        ],
      );

      const updated = await first<FeedItem>(this.db, "SELECT * FROM feed_items WHERE id = ?", [existing.id]);
      if (!updated) throw notFound("Feed item", { itemId: existing.id });
      return updated;
    }

    await this.assertRetainedItemLimit(tenant, input.feedId);

    const id = input.id ?? this.idFactory("item");
    await run(
      this.db,
      `INSERT INTO feed_items (
        id, tenant_id, feed_id, source_id, canonical_url, source_url, title, summary,
        content_excerpt, author, image_url, published_at, fetched_at, hash, status,
        extraction_method, extraction_confidence, relevance_score, tags_json, receipt_id,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        input.tenantId,
        input.feedId,
        input.sourceId,
        input.canonicalUrl,
        input.sourceUrl,
        input.title,
        input.summary ?? null,
        input.contentExcerpt ?? null,
        input.author ?? null,
        input.imageUrl ?? null,
        input.publishedAt ?? null,
        input.fetchedAt ?? now,
        input.hash,
        input.status ?? "active",
        input.extractionMethod,
        input.extractionConfidence,
        input.relevanceScore ?? null,
        encodeJsonArray(input.tags ?? []),
        input.receiptId ?? null,
        now,
        now,
      ],
    );

    const item = await first<FeedItem>(this.db, "SELECT * FROM feed_items WHERE id = ?", [id]);
    if (!item) throw notFound("Feed item", { id });
    return item;
  }

  async listItems(input: {
    feedId: string;
    cursor?: string | null;
    limit?: number;
    status?: FeedItem["status"];
  }): Promise<FeedItem[]> {
    const limit = Math.min(Math.max(input.limit ?? 50, 1), 100);

    if (input.status) {
      return all<FeedItem>(
        this.db,
        `SELECT * FROM feed_items
         WHERE feed_id = ? AND status = ? AND (? IS NULL OR id > ?)
         ORDER BY published_at DESC, fetched_at DESC, id ASC
         LIMIT ?`,
        [input.feedId, input.status, input.cursor ?? null, input.cursor ?? null, limit],
      );
    }

    return all<FeedItem>(
      this.db,
      `SELECT * FROM feed_items
       WHERE feed_id = ? AND (? IS NULL OR id > ?)
       ORDER BY published_at DESC, fetched_at DESC, id ASC
       LIMIT ?`,
      [input.feedId, input.cursor ?? null, input.cursor ?? null, limit],
    );
  }

  async getItemForTenant(input: { itemId: string; tenantId: string }): Promise<FeedItem | null> {
    return first<FeedItem>(this.db, "SELECT * FROM feed_items WHERE id = ? AND tenant_id = ?", [
      input.itemId,
      input.tenantId,
    ]);
  }

  async markItemStatus(input: { itemId: string; tenantId: string; status: FeedItem["status"] }): Promise<FeedItem> {
    await run(this.db, "UPDATE feed_items SET status = ?, updated_at = ? WHERE id = ? AND tenant_id = ?", [
      input.status,
      this.now(),
      input.itemId,
      input.tenantId,
    ]);

    const item = await this.getItemForTenant(input);
    if (!item) throw notFound("Feed item", input);
    return item;
  }

  private async assertRetainedItemLimit(tenant: Tenant, feedId: string): Promise<void> {
    const activeItems = await count(
      this.db,
      "SELECT COUNT(*) AS count FROM feed_items WHERE feed_id = ? AND status = 'active'",
      [feedId],
    );

    if (activeItems >= tenant.max_retained_items_per_feed) {
      throw limitExceeded("Feed retained item limit reached.", {
        tenantId: tenant.id,
        feedId,
        maxRetainedItemsPerFeed: tenant.max_retained_items_per_feed,
        activeItems,
      });
    }
  }
}

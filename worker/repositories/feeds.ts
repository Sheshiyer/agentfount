import { limitExceeded, notFound } from "../db/errors.ts";
import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { all, count, first, run, type Database } from "../db/query.ts";
import type { Feed, Tenant } from "./types.ts";
import { getTenantOrThrow } from "./tenants.ts";

export class FeedRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async createFeed(input: {
    tenantId: string;
    topicId?: string | null;
    name: string;
    slug: string;
    description?: string | null;
    visibility?: Feed["visibility"];
    refreshCadenceMinutes?: number;
    id?: string;
  }): Promise<Feed> {
    const tenant = await getTenantOrThrow(this.db, input.tenantId);
    await this.assertFeedLimit(tenant);

    const refreshCadenceMinutes = input.refreshCadenceMinutes ?? tenant.minimum_refresh_minutes;
    if (refreshCadenceMinutes < tenant.minimum_refresh_minutes) {
      throw limitExceeded("Refresh cadence is below the beta minimum.", {
        minimumRefreshMinutes: tenant.minimum_refresh_minutes,
        requestedRefreshMinutes: refreshCadenceMinutes,
      });
    }

    const now = this.now();
    const id = input.id ?? this.idFactory("feed");

    await run(
      this.db,
      `INSERT INTO feeds (
        id, tenant_id, topic_id, name, slug, description, status, visibility,
        refresh_cadence_minutes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?, ?)`,
      [
        id,
        input.tenantId,
        input.topicId ?? null,
        input.name,
        input.slug,
        input.description ?? null,
        input.visibility ?? "public",
        refreshCadenceMinutes,
        now,
        now,
      ],
    );

    const feed = await this.getFeedByIdForTenant({ feedId: id, tenantId: input.tenantId });
    if (!feed) throw notFound("Feed", { id });
    return feed;
  }

  async getFeedByIdForTenant(input: { feedId: string; tenantId: string }): Promise<Feed | null> {
    return first<Feed>(
      this.db,
      "SELECT * FROM feeds WHERE id = ? AND tenant_id = ? AND deleted_at IS NULL",
      [input.feedId, input.tenantId],
    );
  }

  async getPublicFeedBySlug(slug: string): Promise<Feed | null> {
    return first<Feed>(
      this.db,
      "SELECT * FROM feeds WHERE slug = ? AND visibility = 'public' AND deleted_at IS NULL ORDER BY created_at DESC LIMIT 1",
      [slug],
    );
  }

  async listFeedsForTenant(tenantId: string): Promise<Feed[]> {
    return all<Feed>(
      this.db,
      "SELECT * FROM feeds WHERE tenant_id = ? AND deleted_at IS NULL ORDER BY created_at DESC",
      [tenantId],
    );
  }

  async updateFeedStatus(input: {
    feedId: string;
    tenantId: string;
    status: Feed["status"];
    lastError?: string | null;
  }): Promise<Feed> {
    await run(
      this.db,
      "UPDATE feeds SET status = ?, last_error = ?, updated_at = ? WHERE id = ? AND tenant_id = ?",
      [input.status, input.lastError ?? null, this.now(), input.feedId, input.tenantId],
    );

    const feed = await this.getFeedByIdForTenant(input);
    if (!feed) throw notFound("Feed", input);
    return feed;
  }

  private async assertFeedLimit(tenant: Tenant): Promise<void> {
    const currentFeeds = await count(
      this.db,
      "SELECT COUNT(*) AS count FROM feeds WHERE tenant_id = ? AND deleted_at IS NULL",
      [tenant.id],
    );

    if (currentFeeds >= tenant.max_feeds) {
      throw limitExceeded("Tenant feed limit reached.", {
        tenantId: tenant.id,
        maxFeeds: tenant.max_feeds,
        currentFeeds,
      });
    }
  }
}

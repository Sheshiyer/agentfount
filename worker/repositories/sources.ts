import { limitExceeded, notFound } from "../db/errors.ts";
import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { all, count, first, run, type Database } from "../db/query.ts";
import type { Source } from "./types.ts";
import { assertFeedBelongsToTenant, getTenantOrThrow } from "./tenants.ts";

export class SourceRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async addSource(input: {
    tenantId: string;
    feedId: string;
    url: string;
    canonicalUrl?: string | null;
    sourceType: Source["source_type"];
    extractionMethod?: Source["extraction_method"];
    id?: string;
  }): Promise<Source> {
    const tenant = await getTenantOrThrow(this.db, input.tenantId);
    await assertFeedBelongsToTenant(this.db, input);

    const currentSources = await count(this.db, "SELECT COUNT(*) AS count FROM sources WHERE feed_id = ?", [input.feedId]);
    if (currentSources >= tenant.max_sources_per_feed) {
      throw limitExceeded("Feed source limit reached.", {
        tenantId: input.tenantId,
        feedId: input.feedId,
        maxSourcesPerFeed: tenant.max_sources_per_feed,
        currentSources,
      });
    }

    const now = this.now();
    const id = input.id ?? this.idFactory("src");

    await run(
      this.db,
      `INSERT INTO sources (
        id, tenant_id, feed_id, url, canonical_url, source_type, extraction_method,
        health_status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'unknown', ?, ?)`,
      [
        id,
        input.tenantId,
        input.feedId,
        input.url,
        input.canonicalUrl ?? null,
        input.sourceType,
        input.extractionMethod ?? null,
        now,
        now,
      ],
    );

    const source = await first<Source>(this.db, "SELECT * FROM sources WHERE id = ? AND tenant_id = ?", [id, input.tenantId]);
    if (!source) throw notFound("Source", { id });
    return source;
  }

  async listSources(feedId: string): Promise<Source[]> {
    return all<Source>(this.db, "SELECT * FROM sources WHERE feed_id = ? ORDER BY created_at ASC", [feedId]);
  }

  async updateSourceHealth(input: {
    sourceId: string;
    tenantId: string;
    healthStatus: Source["health_status"];
    extractionMethod?: Source["extraction_method"];
    lastError?: string | null;
  }): Promise<Source> {
    await run(
      this.db,
      `UPDATE sources
       SET health_status = ?, extraction_method = COALESCE(?, extraction_method),
           last_error = ?, last_checked_at = ?, updated_at = ?
       WHERE id = ? AND tenant_id = ?`,
      [
        input.healthStatus,
        input.extractionMethod ?? null,
        input.lastError ?? null,
        this.now(),
        this.now(),
        input.sourceId,
        input.tenantId,
      ],
    );

    const source = await first<Source>(this.db, "SELECT * FROM sources WHERE id = ? AND tenant_id = ?", [
      input.sourceId,
      input.tenantId,
    ]);
    if (!source) throw notFound("Source", input);
    return source;
  }
}

import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { first, run, type Database } from "../db/query.ts";
import { notFound } from "../db/errors.ts";
import type { FeedSnapshot } from "./types.ts";
import { assertFeedBelongsToTenant } from "./tenants.ts";

export class SnapshotRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async putSnapshotRecord(input: {
    tenantId: string;
    feedId: string;
    format: FeedSnapshot["format"];
    r2Key: string;
    etag: string;
    itemCount?: number;
    generatedAt?: string;
    id?: string;
  }): Promise<FeedSnapshot> {
    await assertFeedBelongsToTenant(this.db, input);
    const now = this.now();
    const id = input.id ?? this.idFactory("snap");

    await run(
      this.db,
      `INSERT INTO feed_snapshots (
        id, tenant_id, feed_id, format, r2_key, etag, item_count, stale, generated_at, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`,
      [id, input.tenantId, input.feedId, input.format, input.r2Key, input.etag, input.itemCount ?? 0, input.generatedAt ?? now, now],
    );

    const snapshot = await first<FeedSnapshot>(this.db, "SELECT * FROM feed_snapshots WHERE id = ?", [id]);
    if (!snapshot) throw notFound("Feed snapshot", { id });
    return snapshot;
  }

  async getLatestSnapshot(input: { feedId: string; format: FeedSnapshot["format"] }): Promise<FeedSnapshot | null> {
    return first<FeedSnapshot>(
      this.db,
      `SELECT * FROM feed_snapshots
       WHERE feed_id = ? AND format = ?
       ORDER BY generated_at DESC, created_at DESC
       LIMIT 1`,
      [input.feedId, input.format],
    );
  }

  async markSnapshotStale(feedId: string): Promise<void> {
    await run(this.db, "UPDATE feed_snapshots SET stale = 1 WHERE feed_id = ?", [feedId]);
  }
}

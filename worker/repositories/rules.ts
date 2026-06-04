import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { all, first, run, type Database } from "../db/query.ts";
import { notFound } from "../db/errors.ts";
import type { FeedRule } from "./types.ts";
import { assertFeedBelongsToTenant } from "./tenants.ts";

export class RuleRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async upsertRule(input: {
    tenantId: string;
    feedId: string;
    ruleType: FeedRule["rule_type"];
    mode: FeedRule["mode"];
    value: string;
    threshold?: number | null;
    id?: string;
  }): Promise<FeedRule> {
    await assertFeedBelongsToTenant(this.db, input);

    const existing = await first<FeedRule>(
      this.db,
      "SELECT * FROM feed_rules WHERE tenant_id = ? AND feed_id = ? AND rule_type = ? AND mode = ? AND value = ?",
      [input.tenantId, input.feedId, input.ruleType, input.mode, input.value],
    );

    const now = this.now();
    if (existing) {
      await run(
        this.db,
        "UPDATE feed_rules SET threshold = ?, enabled = 1, updated_at = ? WHERE id = ?",
        [input.threshold ?? null, now, existing.id],
      );
      const updated = await first<FeedRule>(this.db, "SELECT * FROM feed_rules WHERE id = ?", [existing.id]);
      if (!updated) throw notFound("Feed rule", { ruleId: existing.id });
      return updated;
    }

    const id = input.id ?? this.idFactory("rule");
    await run(
      this.db,
      `INSERT INTO feed_rules (
        id, tenant_id, feed_id, rule_type, mode, value, threshold, enabled, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
      [id, input.tenantId, input.feedId, input.ruleType, input.mode, input.value, input.threshold ?? null, now, now],
    );

    const rule = await first<FeedRule>(this.db, "SELECT * FROM feed_rules WHERE id = ?", [id]);
    if (!rule) throw notFound("Feed rule", { id });
    return rule;
  }

  async listRules(feedId: string): Promise<FeedRule[]> {
    return all<FeedRule>(this.db, "SELECT * FROM feed_rules WHERE feed_id = ? ORDER BY created_at ASC", [feedId]);
  }

  async disableRule(ruleId: string): Promise<FeedRule> {
    await run(this.db, "UPDATE feed_rules SET enabled = 0, updated_at = ? WHERE id = ?", [this.now(), ruleId]);
    const rule = await first<FeedRule>(this.db, "SELECT * FROM feed_rules WHERE id = ?", [ruleId]);
    if (!rule) throw notFound("Feed rule", { ruleId });
    return rule;
  }
}

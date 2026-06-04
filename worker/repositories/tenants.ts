import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { all, count, first, run, type Database } from "../db/query.ts";
import { notFound } from "../db/errors.ts";
import type { Tenant, TenantMember, UsageSnapshot } from "./types.ts";

export class TenantRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async getTenantForClerkUser(clerkUserId: string): Promise<Tenant | null> {
    return first<Tenant>(
      this.db,
      `SELECT tenants.*
       FROM tenants
       JOIN tenant_members ON tenant_members.tenant_id = tenants.id
       WHERE tenant_members.clerk_user_id = ? AND tenants.deleted_at IS NULL
       ORDER BY tenants.created_at ASC
       LIMIT 1`,
      [clerkUserId],
    );
  }

  async createTenantForInvite(input: {
    clerkUserId: string;
    inviteCodeId: string;
    tenantId?: string;
    memberId?: string;
  }): Promise<Tenant> {
    const now = this.now();
    const tenantId = input.tenantId ?? this.idFactory("ten");
    const memberId = input.memberId ?? this.idFactory("tm");

    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO tenants (
            id, clerk_owner_user_id, beta_status, plan, created_at, updated_at
          ) VALUES (?, ?, 'active', 'beta', ?, ?)`,
        )
        .bind(tenantId, input.clerkUserId, now, now),
      this.db
        .prepare(
          `INSERT INTO tenant_members (id, tenant_id, clerk_user_id, role, created_at)
           VALUES (?, ?, ?, 'owner', ?)`,
        )
        .bind(memberId, tenantId, input.clerkUserId, now),
    ]);

    const tenant = await first<Tenant>(this.db, "SELECT * FROM tenants WHERE id = ?", [tenantId]);
    if (!tenant) throw notFound("Tenant", { tenantId, inviteCodeId: input.inviteCodeId });
    return tenant;
  }

  async assertTenantMember(input: { tenantId: string; clerkUserId: string }): Promise<TenantMember> {
    const member = await first<TenantMember>(
      this.db,
      "SELECT * FROM tenant_members WHERE tenant_id = ? AND clerk_user_id = ?",
      [input.tenantId, input.clerkUserId],
    );
    if (!member) throw notFound("Tenant membership", input);
    return member;
  }

  async getUsageSnapshot(tenantId: string): Promise<UsageSnapshot> {
    const [feedCount, sourceCount, activeItemCount, apiKeyCount, webhookCount, widgetCount] = await Promise.all([
      count(this.db, "SELECT COUNT(*) AS count FROM feeds WHERE tenant_id = ? AND deleted_at IS NULL", [tenantId]),
      count(this.db, "SELECT COUNT(*) AS count FROM sources WHERE tenant_id = ?", [tenantId]),
      count(this.db, "SELECT COUNT(*) AS count FROM feed_items WHERE tenant_id = ? AND status = 'active'", [tenantId]),
      count(this.db, "SELECT COUNT(*) AS count FROM api_keys WHERE tenant_id = ? AND status = 'active'", [tenantId]),
      count(this.db, "SELECT COUNT(*) AS count FROM webhooks WHERE tenant_id = ? AND status = 'active'", [tenantId]),
      count(this.db, "SELECT COUNT(*) AS count FROM widgets WHERE tenant_id = ? AND status = 'active'", [tenantId]),
    ]);

    return {
      feed_count: feedCount,
      source_count: sourceCount,
      active_item_count: activeItemCount,
      api_key_count: apiKeyCount,
      webhook_count: webhookCount,
      widget_count: widgetCount,
    };
  }

  async listTenantMembers(tenantId: string): Promise<TenantMember[]> {
    return all<TenantMember>(this.db, "SELECT * FROM tenant_members WHERE tenant_id = ? ORDER BY created_at ASC", [tenantId]);
  }
}

export async function getTenantOrThrow(db: Pick<D1Database, "prepare">, tenantId: string): Promise<Tenant> {
  const tenant = await first<Tenant>(db, "SELECT * FROM tenants WHERE id = ? AND deleted_at IS NULL", [tenantId]);
  if (!tenant) throw notFound("Tenant", { tenantId });
  return tenant;
}

export async function assertFeedBelongsToTenant(
  db: Pick<D1Database, "prepare">,
  input: { tenantId: string; feedId: string },
): Promise<void> {
  const exists = await first<{ id: string }>(
    db,
    "SELECT id FROM feeds WHERE id = ? AND tenant_id = ? AND deleted_at IS NULL",
    [input.feedId, input.tenantId],
  );
  if (!exists) throw notFound("Feed", input);
}

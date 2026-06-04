import { RepositoryError, invalidInput, notFound } from "../db/errors.ts";
import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { all, first, run, type Database } from "../db/query.ts";
import type { InviteCode } from "./types.ts";

export class InviteRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async findInviteByCodeHash(codeHash: string): Promise<InviteCode | null> {
    return first<InviteCode>(this.db, "SELECT * FROM invite_codes WHERE code_hash = ?", [codeHash]);
  }

  async issueInvite(input: {
    codeHash: string;
    maxRedemptions?: number;
    expiresAt?: string | null;
    createdBy?: string | null;
    id?: string;
  }): Promise<InviteCode> {
    const now = this.now();
    const id = input.id ?? this.idFactory("inv");

    await run(
      this.db,
      `INSERT INTO invite_codes (
        id, code_hash, status, max_redemptions, issued_by_clerk_user_id, expires_at, created_at
      ) VALUES (?, ?, 'unused', ?, ?, ?, ?)`,
      [id, input.codeHash, input.maxRedemptions ?? 1, input.createdBy ?? null, input.expiresAt ?? null, now],
    );

    const invite = await this.findInviteByCodeHash(input.codeHash);
    if (!invite) throw notFound("Invite code", { id });
    return invite;
  }

  async redeemInvite(input: { codeHash: string; clerkUserId: string; tenantId: string }): Promise<InviteCode> {
    const invite = await this.findInviteByCodeHash(input.codeHash);
    if (!invite) throw notFound("Invite code");

    const now = this.now();
    if (invite.status === "revoked") throw new RepositoryError("invalid_input", "Invite code is revoked.", { inviteId: invite.id });
    if (invite.status === "expired") throw new RepositoryError("invalid_input", "Invite code is expired.", { inviteId: invite.id });
    if (invite.expires_at && invite.expires_at <= now) {
      await run(this.db, "UPDATE invite_codes SET status = 'expired' WHERE id = ?", [invite.id]);
      throw new RepositoryError("invalid_input", "Invite code is expired.", { inviteId: invite.id });
    }
    if (invite.redemption_count >= invite.max_redemptions) {
      throw new RepositoryError("limit_exceeded", "Invite code redemption limit reached.", { inviteId: invite.id });
    }

    const nextCount = invite.redemption_count + 1;
    const nextStatus = nextCount >= invite.max_redemptions ? "redeemed" : "unused";

    await run(
      this.db,
      `UPDATE invite_codes
       SET status = ?, redemption_count = ?, redeemed_by_clerk_user_id = ?,
           redeemed_tenant_id = ?, redeemed_at = ?
       WHERE id = ?`,
      [nextStatus, nextCount, input.clerkUserId, input.tenantId, now, invite.id],
    );

    const redeemed = await first<InviteCode>(this.db, "SELECT * FROM invite_codes WHERE id = ?", [invite.id]);
    if (!redeemed) throw notFound("Invite code", { inviteId: invite.id });
    return redeemed;
  }

  async listInvites(input: { status?: InviteCode["status"] } = {}): Promise<InviteCode[]> {
    if (input.status) {
      return all<InviteCode>(this.db, "SELECT * FROM invite_codes WHERE status = ? ORDER BY created_at DESC", [input.status]);
    }
    return all<InviteCode>(this.db, "SELECT * FROM invite_codes ORDER BY created_at DESC");
  }

  async revokeInvite(inviteId: string): Promise<InviteCode> {
    const now = this.now();
    const result = await run(this.db, "UPDATE invite_codes SET status = 'revoked', revoked_at = ? WHERE id = ?", [now, inviteId]);
    if (!result.success) throw invalidInput("Invite revoke failed.", { inviteId });

    const invite = await first<InviteCode>(this.db, "SELECT * FROM invite_codes WHERE id = ?", [inviteId]);
    if (!invite) throw notFound("Invite code", { inviteId });
    return invite;
  }
}

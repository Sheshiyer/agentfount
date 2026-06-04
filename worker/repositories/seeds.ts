import type { IdFactory } from "../db/id.ts";
import type { Database } from "../db/query.ts";
import { FeedRepository } from "./feeds.ts";
import { InviteRepository } from "./invites.ts";
import { SourceRepository } from "./sources.ts";
import { TenantRepository } from "./tenants.ts";
import type { Feed, InviteCode, Source, Tenant } from "./types.ts";

export function deterministicIdFactory(seed: string): IdFactory {
  const counters = new Map<string, number>();

  return (prefix) => {
    const next = (counters.get(prefix) ?? 0) + 1;
    counters.set(prefix, next);
    return `${prefix}_${seed}_${String(next).padStart(3, "0")}`;
  };
}

export function fixedNow(value = "2026-06-05T00:00:00.000Z"): () => string {
  return () => value;
}

export async function seedInvite(db: Database, input: { codeHash?: string } = {}): Promise<InviteCode> {
  const inviteRepository = new InviteRepository(db, {
    idFactory: deterministicIdFactory("invite"),
    now: fixedNow(),
  });
  return inviteRepository.issueInvite({
    id: "inv_seed_001",
    codeHash: input.codeHash ?? "hash_seed_invite",
    maxRedemptions: 1,
    createdBy: "user_seed_admin",
  });
}

export async function seedTenant(db: Database, input: { clerkUserId?: string } = {}): Promise<Tenant> {
  const tenantRepository = new TenantRepository(db, {
    idFactory: deterministicIdFactory("tenant"),
    now: fixedNow(),
  });
  return tenantRepository.createTenantForInvite({
    tenantId: "ten_seed_001",
    memberId: "tm_seed_001",
    clerkUserId: input.clerkUserId ?? "user_seed_owner",
    inviteCodeId: "inv_seed_001",
  });
}

export async function seedFeed(db: Database, tenantId = "ten_seed_001"): Promise<Feed> {
  const feedRepository = new FeedRepository(db, {
    idFactory: deterministicIdFactory("feed"),
    now: fixedNow(),
  });
  return feedRepository.createFeed({
    tenantId,
    id: "feed_seed_001",
    name: "Seed Feed",
    slug: "seed-feed",
    visibility: "public",
    refreshCadenceMinutes: 15,
  });
}

export async function seedSource(db: Database, tenantId = "ten_seed_001", feedId = "feed_seed_001"): Promise<Source> {
  const sourceRepository = new SourceRepository(db, {
    idFactory: deterministicIdFactory("source"),
    now: fixedNow(),
  });
  return sourceRepository.addSource({
    tenantId,
    feedId,
    id: "src_seed_001",
    url: "https://example.com/feed.xml",
    sourceType: "native_rss",
    extractionMethod: "rss",
  });
}

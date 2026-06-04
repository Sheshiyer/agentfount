# D1 Schema And Repository Contract

Owning issue: `AF-002`

Status: frozen for Phase 2 implementation.

## Data Principles

- D1 is the control-plane source of truth.
- R2/KV/Cache API are delivery/cache layers, not primary truth.
- Every user-owned record must be scoped by `tenant_id` unless it is a global immutable event or public lookup.
- IDs use prefixed string IDs for API stability: `ten_`, `feed_`, `src_`, `item_`, `run_`, `job_`, `wh_`, `key_`.
- Soft deletes use `deleted_at` where recovery or audit matters.
- API keys and tokens store hashes only.
- Timestamps are ISO-8601 UTC strings.

## Tables

| Table | Purpose | Owner |
| --- | --- | --- |
| `tenants` | individual beta account container | auth/backend |
| `tenant_members` | maps Clerk users to tenants | auth/backend |
| `invite_codes` | invite redemption and beta provenance | auth/backend |
| `api_keys` | scoped API/MCP keys | auth/backend |
| `topics` | user intent and scaffold metadata | ai/backend |
| `feeds` | feed contract root | backend |
| `sources` | website/native RSS source URLs | ingestion |
| `feed_rules` | keyword/domain/metadata/semantic rules | rules/ai |
| `feed_items` | canonical normalized items | ingestion |
| `item_embeddings` | Vectorize vector metadata | ai |
| `feed_snapshots` | rendered output pointers and ETags | delivery |
| `bundles` | merged feed outputs | delivery |
| `bundle_feeds` | feed membership in bundles | delivery |
| `widgets` | public embed config | frontend/delivery |
| `refresh_runs` | feed refresh execution history | ingestion/ops |
| `refresh_jobs` | queued job metadata and attempts | jobs/ops |
| `job_receipts` | extraction/transform/delivery receipts | ops |
| `webhooks` | outbound signed webhook config | delivery |
| `webhook_deliveries` | delivery attempt history | delivery/ops |
| `clerk_webhook_events` | idempotent Clerk webhook receipt | auth |
| `usage_events` | beta usage and product analytics | ops/business |

## Repository Interfaces

Implementation should place repository functions under `src/lib/db`.

### TenantRepository

- `getTenantForClerkUser(clerkUserId)`
- `createTenantForInvite({ clerkUserId, inviteCodeId })`
- `assertTenantMember({ tenantId, clerkUserId })`
- `getUsageSnapshot(tenantId)`

### InviteRepository

- `findInviteByCodeHash(codeHash)`
- `redeemInvite({ codeHash, clerkUserId, tenantId })`
- `listInvites({ status })`
- `issueInvite({ codeHash, maxRedemptions, expiresAt, createdBy })`
- `revokeInvite(inviteId)`

### FeedRepository

- `createFeed({ tenantId, topicId, name, slug, visibility, refreshCadenceMinutes })`
- `getFeedByIdForTenant({ feedId, tenantId })`
- `getPublicFeedBySlug(slug)`
- `updateFeedStatus({ feedId, status, lastError })`
- `listFeedsForTenant(tenantId)`

### SourceRepository

- `addSource({ feedId, url, sourceType })`
- `listSources(feedId)`
- `updateSourceHealth({ sourceId, healthStatus, extractionMethod, lastError })`

### RuleRepository

- `upsertRule({ feedId, ruleType, mode, value, semantic })`
- `listRules(feedId)`
- `disableRule(ruleId)`

### ItemRepository

- `upsertCanonicalItem(item)`
- `listItems({ feedId, cursor, limit, status })`
- `getItemForTenant({ itemId, tenantId })`
- `markItemStatus({ itemId, status })`

### SnapshotRepository

- `putSnapshotRecord({ feedId, format, r2Key, etag })`
- `getLatestSnapshot({ feedId, format })`
- `markSnapshotStale(feedId)`

### JobRepository

- `createRefreshRun({ feedId, trigger })`
- `recordJobAttempt({ jobId, status, error })`
- `recordReceipt(receipt)`
- `completeRefreshRun({ runId, counts })`

### WebhookRepository

- `createWebhook({ feedId, endpointUrl, signingSecretRef, events })`
- `listWebhooks(feedId)`
- `recordWebhookDelivery(delivery)`

## Beta Limits

The data layer must enforce or expose enough data to enforce:

- 10 feeds per tenant.
- 5 sources per feed.
- 100 retained active items per feed.
- minimum 15-minute refresh cadence.
- no custom extraction plugin records in MVP.
- no billing records in beta.

## Index Requirements

The initial migration includes indexes for:

- tenant membership lookup by Clerk user id.
- feed lookup by tenant and slug.
- public feed lookup by slug.
- source lookup by feed.
- item lookup by feed and publication time.
- item dedupe by feed and canonical URL/hash.
- snapshot lookup by feed and format.
- webhook deliveries by webhook and created time.
- refresh runs by feed and created time.

## Migration

The ordered draft migration is `migrations/0001_initial.sql`.

Phase 2 may adjust D1-specific syntax only if the semantic table/column contract stays intact. Any table/column rename requires a contract update issue.

## Validation For AF-002

- All MVP tables are represented.
- Initial migration is ordered and deterministic.
- Repository interface names are defined.
- Ownership and beta limit enforcement points are clear.

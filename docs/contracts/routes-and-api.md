# Routes And API Contract

Owning issue: `AF-001`

Status: frozen for Phase 2 implementation.

## Route Principles

- Public routes may render without authentication unless they activate a feed or read a private feed.
- Dashboard routes require a Clerk session and tenant ownership.
- API routes must return JSON with stable error envelopes.
- Machine-output routes return the requested machine format, not UI HTML.
- Public feeds are readable by slug when `feeds.visibility = public`.
- Private feed reads require a read token or scoped API key.
- No paid billing routes exist in beta.

## Public UI Routes

| Route | Purpose | Auth | Notes |
| --- | --- | --- | --- |
| `/` | Landing and compact topic capture | none | Current branded prototype route. |
| `/new` | Public feed scaffold builder | none for draft | Draft remains session-bound until invite activation. |
| `/invite` | Redeem invite code and continue to Clerk | invite code | Supports valid, invalid, expired, revoked states. |
| `/sign-in` | Clerk sign-in surface | Clerk | Framework route once Clerk is wired. |
| `/sso-callback` | Clerk handoff after auth | Clerk | Binds saved draft to tenant when invite is valid. |
| `/f/:slug` | Human-readable public feed preview | depends on visibility | Private feeds prompt for read token. |
| `/embed/:slug.html` | Iframe-compatible widget preview | public/private token | Machine-ish UI, cacheable. |
| `/alternatives/rss-app` | Future comparison/acquisition page | none | Deferred until launch content work. |

## Machine Delivery Routes

| Route | Method | Format | Auth | Cache |
| --- | --- | --- | --- | --- |
| `/f/:slug/rss.xml` | `GET` | RSS 2.0 XML | public slug or read token | ETag plus stale-while-rebuild |
| `/f/:slug.xml` | `GET` | RSS 2.0 XML | public slug or read token | alias of RSS route |
| `/f/:slug/feed.json` | `GET` | JSON Feed v1.1-compatible JSON | public slug or read token | ETag plus stale-while-rebuild |
| `/f/:slug.json` | `GET` | JSON Feed v1.1-compatible JSON | public slug or read token | alias of JSON route |
| `/f/:slug/events.ndjson` | `GET` | newline-delimited feed events | public slug or read token | cursor-based, not full-page cache |
| `/embed/:slug.js` | `GET` | embeddable script | public slug or read token | cacheable |
| `/embed/:widgetToken` | `GET` | widget HTML/JSON depending client | widget token | cacheable |

## App Routes

| Route | Purpose | Required role | Primary data |
| --- | --- | --- | --- |
| `/app` | Dashboard and feed overview | tenant owner | feeds, refresh_runs, usage_events |
| `/app/feeds/new` | Authenticated scaffold flow | tenant owner | scaffold draft, sources, rules |
| `/app/feeds/:id` | Feed operations overview | feed owner | feed, latest items, health, receipts |
| `/app/feeds/:id/items` | Browse/search feed items | feed owner | feed_items, item_embeddings |
| `/app/feeds/:id/sources` | Manage source URLs and extraction health | feed owner | sources, refresh_runs |
| `/app/feeds/:id/rules` | Keyword/domain/semantic rules | feed owner | feed_rules |
| `/app/feeds/:id/delivery` | Output URLs, read tokens, widgets | feed owner | feed_snapshots, widgets, api_keys |
| `/app/feeds/:id/webhooks` | Webhook config and delivery events | feed owner | webhooks, webhook_deliveries |
| `/app/feeds/:id/mcp` | MCP beta tools/resources and keys | feed owner | api_keys, feed resources |
| `/app/bundles` | Merged feed outputs | tenant owner | bundles, bundle_feeds |
| `/app/settings/api-keys` | API key management | tenant owner | api_keys |
| `/app/invites` | Invite admin for beta operators | beta admin | invite_codes |
| `/app/settings` | Account and beta limits | tenant owner | tenant, usage_events |

## API Routes

All API routes return:

```json
{
  "ok": true,
  "data": {},
  "meta": {}
}
```

Errors return:

```json
{
  "ok": false,
  "error": {
    "code": "not_found",
    "message": "Feed not found.",
    "details": {}
  }
}
```

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/v1/feeds` | `GET` | Clerk or API key | List authorized feeds. |
| `/api/v1/feeds` | `POST` | Clerk | Create from explicit approved config. |
| `/api/v1/feeds/scaffold` | `POST` | Clerk or public draft session | Draft feed plan from topic/source intent. |
| `/api/v1/feeds/:id/items` | `GET` | Clerk/API key/read scope | Paginated items with optional filters. |
| `/api/v1/feeds/:id/refresh` | `POST` | Clerk/API key write scope | Enqueue refresh through feed coordinator. |
| `/api/v1/search` | `POST` | Clerk/API key search scope | Semantic search across authorized feeds. |
| `/api/v1/webhooks/test` | `POST` | Clerk/API key write scope | Send signed test event to configured endpoint. |
| `/api/v1/mcp` | `POST` | API key or Clerk session | Minimal MCP-compatible beta endpoint. |
| `/webhooks/clerk` | `POST` | Clerk webhook signature | User and session sync events. |
| `/healthz` | `GET` | none | Runtime health. |

## MCP Beta Surface

Tools:

- `create_feed`
- `test_extraction`
- `query_items`
- `subscribe_webhook`
- `summarize_cluster`

Resources:

- `feed://{feed_id}`
- `item://{item_id}`
- `topic://{topic_id}`
- `source://{source_id}`

MCP responses default to concise mode. Detailed mode may include receipts, extraction traces, and semantic match explanations.

## Queue Contracts

Queue names are frozen as logical names; exact Wrangler binding names may be adapted during `AF-006`.

| Queue | Producer | Consumer | Payload |
| --- | --- | --- | --- |
| `feed-refresh` | scheduler, API refresh route, scaffold approval | `workers/ingest.ts` | `RefreshFeedJob` |
| `item-enrichment` | ingest worker | enrichment worker/module | `EnrichItemJob` |
| `embedding` | ingest/enrichment worker | embedding worker/module | `EmbedItemJob` |
| `snapshot-rebuild` | ingest worker, rule updates | feed worker/job module | `RebuildSnapshotJob` |
| `webhook-delivery` | snapshot rebuild, item create | webhook worker | `DeliverWebhookJob` |

Job envelope:

```json
{
  "job_id": "job_01H...",
  "tenant_id": "ten_01H...",
  "feed_id": "feed_01H...",
  "idempotency_key": "feed_01H...:refresh:2026-06-04T16:00:00Z",
  "attempt": 1,
  "created_at": "2026-06-04T16:00:00.000Z",
  "payload": {}
}
```

## Cloudflare Bindings

| Binding | Type | Purpose |
| --- | --- | --- |
| `DB` | D1 | control-plane data |
| `FEED_BUCKET` | R2 | snapshots, raw source snapshots, receipts |
| `CACHE_KV` | KV | hot metadata, read-token cache, stale state |
| `VECTORIZE_INDEX` | Vectorize | item embeddings |
| `FEED_REFRESH_QUEUE` | Queue producer | refresh jobs |
| `ITEM_ENRICHMENT_QUEUE` | Queue producer | enrichment jobs |
| `EMBEDDING_QUEUE` | Queue producer | embedding jobs |
| `SNAPSHOT_REBUILD_QUEUE` | Queue producer | snapshot rebuild jobs |
| `WEBHOOK_DELIVERY_QUEUE` | Queue producer | webhook delivery |
| `FEED_COORDINATOR` | Durable Object | per-feed locks and rebuild ordering |
| `BROWSER` | Browser Rendering | fallback extraction only |

## Environment Variables

| Variable | Scope | Required | Notes |
| --- | --- | --- | --- |
| `CLERK_PUBLISHABLE_KEY` | frontend/server | yes | public Clerk key |
| `CLERK_SECRET_KEY` | server | yes | secret, never exposed |
| `CLERK_WEBHOOK_SECRET` | server | yes | verifies Clerk webhook |
| `CLERK_JWT_AUDIENCE` | server | yes | API token audience |
| `APP_BASE_URL` | server | yes | canonical app URL |
| `PUBLIC_FEED_BASE_URL` | server | yes | canonical feed URLs |
| `NVIDIA_NIM_API_KEY` | server | beta flag | provider secret |
| `NVIDIA_NIM_BASE_URL` | server | beta flag | provider endpoint |
| `DEFAULT_EMBEDDING_MODEL` | server | beta flag | selected NIM embedding model |
| `INVITE_ADMIN_USER_IDS` | server | optional | comma-separated Clerk user ids |

## Validation For AF-001

- Route inventory includes public, app, machine output, API, webhook, and health routes.
- Queue and binding names are explicit.
- Env contract is explicit.
- Downstream issue dependencies remain unchanged.

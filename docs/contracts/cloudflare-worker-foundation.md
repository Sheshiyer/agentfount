# Cloudflare Worker Foundation

Issue: `AF-006`

AgentFount uses a single Cloudflare Worker deployment unit for the React SPA shell and beta API foundation.

## Runtime

- Worker entry: `worker/index.ts`
- SPA entry: `src/App.tsx`
- Static assets: Vite client build, served through Workers Static Assets
- Worker-first routes: `/healthz`, `/__scheduled`, `/api/*`, `/webhooks/*`, `/mcp/*`
- Asset fallback: all other paths fall back to the React Router SPA shell
- Compatibility date: `2026-06-04`
- Compatibility flags: `nodejs_compat`
- Observability: logs enabled at 100 percent sampling for beta, traces sampled at 5 percent

## Bindings

Non-secret bindings are declared in `wrangler.jsonc` and typed through generated `worker-configuration.d.ts`.

| Binding | Type | Purpose |
| --- | --- | --- |
| `ASSETS` | Static assets fetcher | Serve the React SPA and public brand media |
| `DB` | D1 | Tenants, feeds, sources, items, jobs, and contracts |
| `CACHE_KV` | KV | Hot feed metadata, read-token lookup, and stale delivery cache |
| `FEED_BUCKET` | R2 | Rendered feed snapshots, receipts, raw fetch snapshots, exports |
| `VECTORIZE_INDEX` | Vectorize | Item embeddings for semantic dedupe and topic filtering |
| `BROWSER` | Browser Rendering | Fallback extraction for static fetch failures |
| `FEED_COORDINATOR` | Durable Object | Per-feed refresh serialization and idempotency |
| `FEED_REFRESH_QUEUE` | Queue producer | Source refresh jobs |
| `ITEM_ENRICHMENT_QUEUE` | Queue producer | Summary/tag/extraction receipt jobs |
| `EMBEDDING_QUEUE` | Queue producer | Embedding generation jobs |
| `SNAPSHOT_REBUILD_QUEUE` | Queue producer | RSS/JSON/NDJSON/widget snapshot rebuild jobs |
| `WEBHOOK_DELIVERY_QUEUE` | Queue producer | Signed outbound webhook delivery jobs |

The root Worker also consumes `agentfount-feed-refresh` in AF-006 only as a smoke handler. Later issues should split consumers if independent throughput or deploy ownership requires it.

## Variables And Secrets

Committed vars:

- `ENVIRONMENT`
- `APP_BASE_URL`
- `PUBLIC_FEED_BASE_URL`
- `CLERK_JWT_AUDIENCE`
- `DEFAULT_EMBEDDING_MODEL`
- `NIM_BASE_URL`

Secrets must not be committed. Add them with Wrangler:

```bash
npx wrangler secret put CLERK_SECRET_KEY
npx wrangler secret put CLERK_WEBHOOK_SECRET
npx wrangler secret put NIM_API_KEY
npx wrangler secret put WEBHOOK_SIGNING_SECRET_ROOT
```

## Smoke Routes

- `GET /healthz`: liveness response
- `GET /__scheduled`: local/manual scheduled-handler smoke endpoint that records the same `scheduled_tick` event as the exported cron handler
- `GET /api/v1/_smoke`: route, var, and binding presence response
- `GET /api/v1/_smoke/feed-coordinator`: Durable Object binding smoke response

Reserved `/api/*`, `/webhooks/*`, and `/mcp/*` routes return a typed `not_implemented` JSON envelope until their owning issues land.

## Local Commands

```bash
npm run types:worker
npm run types:worker:check
npm run build
npm run smoke:worker
```

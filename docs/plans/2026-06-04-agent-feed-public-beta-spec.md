# Agent-Consumable Feed SaaS Public Beta Spec

## Intent
Build a public beta SaaS inspired by RSS.app, but not limited to feed generation and widgets. The product should become an AI-assisted feed infrastructure layer for agents, researchers, and automation builders.

The core promise:

> Describe a topic, source set, or monitoring job. The product scaffolds a feed, discovers sources, extracts and normalizes updates, enriches them with AI and embeddings, then delivers stable RSS, JSON, NDJSON/replay, webhook, widget, and MCP-compatible outputs.

## Source-Backed Baseline
RSS.app's public help center describes a product that creates, manages, filters, organizes, alerts, and displays feeds. Its visible baseline includes feed generation from websites/social channels, bundles, collections, filters, bots/alerts, widgets, translation, and API/webhook-style integrations.

References:
- https://help.rss.app/en/articles/10729478-what-is-rss-app
- https://help.rss.app/en/articles/11124064-how-to-use-rss-app-your-quick-start-guide

Cloudflare's current React Router guide supports creating a full-stack React Router app on Workers with the Cloudflare Vite plugin, and shows generated config including `nodejs_compat` and observability. Clerk's current React Router quickstart supports framework mode with `@clerk/react-router`, `clerkMiddleware()`, and `rootAuthLoader()`.

References:
- https://developers.cloudflare.com/workers/framework-guides/web-apps/react-router/
- https://clerk.com/docs/react-router/getting-started/quickstart
- https://developers.cloudflare.com/workers/best-practices/workers-best-practices/
- https://docs.nvidia.com/nim/nemo-retriever/text-embedding/latest/overview.html
- https://docs.nvidia.com/nim/nemo-retriever/text-embedding/1.7.0/support-matrix.html

## Product Positioning
Working category:

> Agent-ready RSS and data feeds.

RSS.app is strong at making feeds and widgets easy for human users. This product should be strong at making feeds reliable, typed, explainable, searchable, and consumable by AI systems.

The product should still include recognizable RSS.app-style utility:
- URL to feed.
- Topic to feed.
- Feed filters.
- Bundles.
- Embeds/widgets.
- Alerts/webhooks.
- Hosted RSS/XML output.

The moat should be:
- AI-assisted feed scaffolding.
- Embedding-driven topic filters.
- Stable data contracts for agents.
- Item provenance and extraction receipts.
- Feed quality evaluation.
- Delivery profiles for different consumers.
- Minimal MCP-compatible tools and resources from the public beta, then a richer MCP server once the API stabilizes.

## First ICP
Recommended first ICP:

> Agent builders and automation engineers who need trusted topic streams for AI workflows.

Secondary ICPs:
- Researchers and analysts monitoring a topic.
- Marketers/content teams that need embedded feeds and alerts.
- Founders looking for an RSS.app alternative.

This order matters. If we build first for marketers, we risk making a widget product. If we build first for agent builders, widgets still exist, but the deeper infrastructure has to be correct.

## Public Beta Wedge
The first invite-code beta tool should be:

> AI Topic Feed Builder

Input:
- A topic, company, market, person, product, or URL.
- Optional purpose: "for research", "for agent monitoring", "for website widget", "for competitor tracking".

Output:
- Proposed feed name and description.
- Source candidates.
- Include/exclude keywords.
- Semantic include/exclude rule.
- Refresh cadence.
- Delivery profile.
- Preview items when available.
- RSS and JSON output URLs after user approval.

This can become the public acquisition page and the onboarding flow.

## MVP User Journey
1. Visitor opens public beta page.
2. Visitor enters a topic or URL.
3. System drafts a feed plan.
4. Visitor signs in with Clerk and an invite code to activate it.
5. App enqueues source discovery/refresh.
6. User sees feed status, preview items, and extraction confidence.
7. User tunes keyword/semantic rules and hides/pins/blocks items.
8. User copies RSS, JSON, NDJSON/replay, webhook, or widget embed.
9. User connects an agent through API key or MCP-compatible tools/resources.
10. System tracks feed quality and delivery health.

## Architecture
### Runtime
- Cloudflare Workers host the app and API.
- React Router framework mode provides the full-stack UI; Worker-served static delivery is acceptable if implementation discovery shows the first dashboard does not need full framework-mode complexity.
- Wrangler manages local dev, types, config, and deploy checks.
- Clerk handles dashboard authentication and user/session state. API Workers must verify Clerk tokens with backend verification, audience checks, and authorized-party checks.
- Tenant model is individual accounts only for MVP; Clerk orgs/teams are deferred.

### Data And Storage
- D1 for control-plane truth: tenants, feed intent, sources, rules, items, jobs, API keys, webhooks, and usage events.
- R2 for delivery-plane snapshots: rendered RSS/JSON/embed outputs, raw source snapshots, extraction receipts, larger archives, and generated exports.
- Cache API/KV for hot feed metadata, public RSS/JSON/widget cache entries, read tokens, stale-while-rebuild state, and rate-limit metadata.
- Vectorize for embeddings and semantic search/filtering, behind a beta flag until cost/quality are proven.

### Work Execution
- Queues handle refresh, enrichment, embedding, snapshot rebuild, and webhook delivery jobs.
- Scheduled handler enqueues due feed refreshes.
- Durable Objects should be used narrowly for coordination atoms:
  - One `FeedCoordinator` per feed for refresh locking, idempotency, rebuild ordering, and backoff.
  - Long-running scaffold orchestration if needed.
  - Widget live-preview session only if regular request state is insufficient.

Do not use a single global Durable Object; that would create an avoidable bottleneck.

### AI Layer
Use a provider abstraction from the start:
- `ScaffoldProvider`: topic to feed plan.
- `SummaryProvider`: item summary and tags.
- `EmbeddingProvider`: vector representation.
- `ExtractionAdvisor`: proposes selectors/rules when static extraction is weak.

MVP uses NVIDIA NIM inference plus mocks in tests. Initial embedding candidates to poll/evaluate include `nvidia/nv-embedqa-e5-v5` and `nvidia/llama-3.2-nv-embedqa-1b-v2`. The chosen model should be selected by availability, latency, cost, dimensions, retrieval quality, and current NIM list freshness.

Browser-rendered scraping is included in MVP through Cloudflare Browser Rendering, but only as a fallback when static extraction fails.

## Core Modules
- `src/lib/feed-engine`: discovery, parser, extractor, normalizer, dedupe, RSS/JSON renderer.
- `src/lib/scaffolder`: topic prompt to feed draft, source proposals, approval boundary.
- `src/lib/enrichment`: summaries, tags, embeddings.
- `src/lib/rules`: keyword, domain, metadata, and semantic filtering.
- `src/lib/delivery`: RSS, JSON Feed, widgets, webhook payloads.
- `src/lib/jobs`: queue payloads, refresh runner, retry logic, receipts.
- `src/lib/auth`: Clerk session and tenant ownership checks.
- `src/lib/db`: D1 query/repository layer.
- `src/lib/evals`: freshness, duplicate rate, relevance, extraction quality.
- `workers/api.ts`: authenticated control-plane Worker; verifies Clerk/API-key identity, writes D1, and enqueues work.
- `workers/feed.ts`: public delivery Worker; reads KV/R2 first, then falls back to D1.
- `workers/ingest.ts`: queue consumer; fetches sources, normalizes, dedupes, stores items, and rebuilds snapshots.
- `workers/scheduler.ts`: cron Worker; scans due feeds and enqueues refresh jobs.
- `workers/webhooks.ts`: Clerk webhook sync and future delivery webhook handling.
- `src/durable-objects/feed-coordinator.ts`: one per feed; serializes refreshes and rebuilds.

## Routes
### Public
- `/`: product/onboarding surface centered on the AI Topic Feed Builder.
- `/new`: public feed scaffold input.
- `/f/:slug/rss.xml`: public RSS output.
- `/f/:slug/feed.json`: public JSON feed output.
- `/f/:slug.xml`: shorter public RSS output.
- `/f/:slug.json`: shorter public JSON output.
- `/f/:slug/events.ndjson`: append/replay-friendly agent event stream.
- `/embed/:widgetToken`: public widget render.
- `/embed/:slug.js`: embeddable script output.
- `/embed/:slug.html`: iframe-compatible output.
- `/alternatives/rss-app`: later comparison page.

### Authenticated App
- `/app`: feed dashboard.
- `/app/feeds/new`: create/scaffold feed.
- `/app/feeds/:id`: feed overview.
- `/app/feeds/:id/rules`: filters and semantic rules.
- `/app/feeds/:id/delivery`: RSS/API/webhook/widget outputs.
- `/app/bundles`: merged feeds.
- `/app/settings/api-keys`: agent/API access.
- `/app/invites`: invite-code issuance and redemption status for beta admins, if needed.

### API
- `GET /api/v1/feeds`
- `POST /api/v1/feeds`
- `POST /api/v1/feeds/scaffold`
- `GET /api/v1/feeds/:id/items`
- `POST /api/v1/feeds/:id/refresh`
- `POST /api/v1/search`
- `POST /api/v1/webhooks/test`
- Minimal MCP-compatible endpoint for `create_feed`, `test_extraction`, `query_items`, `subscribe_webhook`, and `summarize_cluster`.
- `POST /webhooks/clerk`
- `GET /healthz`
- Published feeds are public by slug. Private feed outputs require a read token or scoped API key.

## Database Draft
- `tenants`
- `memberships`
- `invite_codes`
- `topics`
- `api_keys`
- `feeds`
- `sources`
- `feed_rules`
- `feed_items`
- `item_embeddings`
- `feed_snapshots`
- `bundles`
- `bundle_feeds`
- `widgets`
- `refresh_runs`
- `refresh_jobs`
- `job_receipts`
- `webhooks`
- `webhook_deliveries`
- `clerk_webhook_events`
- `usage_events`

## Agent-Facing Design
The API should be designed around workflows, not raw CRUD only.

Important beta MCP-style tools:
- `create_feed`: create a feed draft from a user intent and explicit sources.
- `test_extraction`: test source extraction and return evidence/receipt.
- `query_items`: retrieve high-signal recent updates or semantic matches.
- `subscribe_webhook`: configure signed delivery.
- `summarize_cluster`: summarize a cluster of matching updates with provenance.

Important beta MCP-style resources:
- `feed://`
- `item://`
- `topic://`
- `source://`

Tool responses should be concise by default, include stable identifiers, and expose detailed mode only when requested.

## Analytics Plan
Track decisions, not vanity:
- `signup_completed`
- `topic_scaffold_submitted`
- `feed_plan_generated`
- `feed_created`
- `refresh_enqueued`
- `refresh_succeeded`
- `refresh_failed`
- `semantic_rule_created`
- `item_hidden`
- `item_pinned`
- `widget_published`
- `api_key_created`
- `public_feed_requested`
- `webhook_delivered`

## Verification Plan
### Unit
- RSS/Atom parser fixtures.
- HTML extraction fixtures.
- URL canonicalization.
- Item hashing and dedupe.
- Keyword/domain/metadata rules.
- RSS XML and JSON Feed rendering.
- API response schema validation.
- NDJSON event/replay cursor validation.

### Integration
- Clerk-protected routes deny anonymous users.
- Create feed from URL, refresh, persist items, render RSS/JSON.
- Scaffold topic, approve draft, create feed.
- Queue consumer processes refresh jobs idempotently.
- Webhook delivery signs payloads and records receipts.
- Semantic rule filters fixture items.
- Duplicate queue messages are idempotent.
- Failed refreshes produce retry state and dead-letter records.

### Cloudflare
- `wrangler types`
- `wrangler check`
- `tsc --noEmit`
- `wrangler dev --test-scheduled`
- `@cloudflare/vitest-pool-workers` for bindings and Durable Object behavior.
- Auth tests cover missing token, invalid Clerk token, wrong audience, wrong authorized party, and tenant boundary access.
- Delivery tests cover RSS XML validation, JSON schema validation, ETag, `Cache-Control`, KV/R2 fallback, and stale-while-rebuild behavior.
- Agent delivery tests cover NDJSON replay, MCP-compatible tool schemas, concise default responses, and actionable errors.
- Security tests cover hashed API keys, Clerk webhook signature verification, and private feed token rotation.

### Browser
- Public scaffold page.
- Dashboard feed list/detail.
- Feed creation flow.
- Widget preview and public embed.
- Viewports: 320px, 768px, 1024px, 1440px.

## Open Decisions
1. Product name and domain.
2. Exact minimum MCP transport and auth details for public beta.
3. NVIDIA NIM model polling/evaluation method and first production embedding model.
4. Free beta limits for AI scaffold runs, embedding storage, and Browser Rendering fallback use.

## Bounded Public Beta Limits
- 10 feeds per user.
- 5 sources per feed.
- 100 retained items per feed.
- Minimum 15-minute refresh interval.
- No custom extraction plugins.
- No billing in MVP.
- No real-time streams in MVP.
- Invite-code gate.
- Individual accounts only.
- Websites and native RSS only; social media sources are deferred.

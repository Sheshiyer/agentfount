## Agent-Consumable RSS Product Plan

### Status
- [x] Confirm active folder is greenfield/empty.
- [x] Read relevant local skills for competitor teardown, customer research, free-tool strategy, API design, auth, Cloudflare Workers, Durable Objects, Wrangler, analytics, content strategy, and MCP-style agent tooling.
- [x] Correct product direction from a basic rss.app clone to a public beta SaaS for AI-assisted, embedding-driven data delivery feeds.
- [x] Start parallel competitor-gap and Cloudflare/Clerk architecture research.
- [x] Rewrite implementation plan around Cloudflare + Clerk.
- [x] Ask remaining product-shaping questions.
- [x] Lock user decisions: invite codes, all three demos, NVIDIA NIM/custom embeddings, public-by-slug/private-by-read-token, MCP as hard MVP, individual tenants, static-first Browser Rendering fallback, no beta billing.
- [x] Generate initial product/domain name shortlist with live availability checks.
- [x] Select product/domain: AgentFount at `agentfount.space` (Vercel availability snapshot: available on 2026-06-04).
- [x] Generate visual moodboard and branding/media assets before coding.
- [x] Review generated assets with user before copying into project.
- [x] Generate responsive webapp contact sheet before coding.
  - [x] Define complete page/screen inventory.
  - [x] Create mobile/tablet/desktop mockups for each page.
  - [x] Export a reviewable PNG contact sheet.
  - [x] Document design notes and gaps.
- [x] Run image-first visual refinement pass because the first moodboard/contact sheet finish does not match tightly enough.
  - [x] Define image-first pass brief and representative screens.
  - [x] Generate high-fidelity image-only screens.
  - [x] Inspect outputs and extract HTML translation rules.
  - [x] Rebuild HTML contact sheet from the refined visual grammar.
  - [x] Export updated review PNG.
- [x] Reset visual direction to a 5-6 image brand/media pass and ignore contact sheets v1/v2 for design direction.
  - [x] Document contact-sheet reset and new brand/media-only plan.
  - [x] Generate 5-6 brand/media images from the existing moodboard/branding assets.
  - [x] Inspect outputs and quarantine drift.
  - [x] Document selected media assets and defer responsive screen-size work until flow design.
- [x] Plan Figma-style design system, screens, integrations, components, and implementation modules before coding.
  - [x] Define Figma file/page structure and brand style sheet.
  - [x] Inventory all MVP screens and states.
  - [x] Inventory reusable components and variants.
  - [x] Map integrations to UI surfaces and backend modules.
  - [x] Define engineering module boundaries for implementation.
- [x] Design Flow 1, Visitor Topic To Invite, as true-size mobile/tablet/desktop frames.
  - [x] Define Flow 1 state/frame inventory.
  - [x] Create Figma-style HTML board with 390, 768, and 1440 width frames.
  - [x] Export review PNG.
  - [x] Document visual/UX notes and implementation implications.
- [x] Adapt the landing page to the AgentFount brand and product direction.
  - [x] Read pasted recreation prompt.
  - [x] Inspect project dependency state.
  - [x] Scaffold React + TypeScript + Vite + Tailwind app files.
  - [x] User correction: do not recreate Asme; rebuild around AgentFount.
  - [x] Re-read AgentFount brand/media and Flow 1 design docs.
  - [x] Copy approved AgentFount media into the app.
  - [x] Implement AgentFount public beta hero, builder, topology, receipt, delivery, and invite sections.
  - [x] Install dependencies and verify build.
  - [x] Run local browser verification.
- [x] Create GitHub repository and persist the platform plan as GitHub issues.
  - [x] Verify this folder is not already its own GitHub repo.
  - [x] Confirm parent repo remote points to unrelated `Sheshiyer/iverif-wiki`.
  - [x] Read requested README, Swarm Architect, and GitHub Next Wave Orchestrator skills.
  - [x] Add repo README, `.gitignore`, README generator config, and GitHub issue roadmap.
  - [x] Initialize local repo and push `Sheshiyer/agentfount`.
  - [x] Create labels and GitHub issues from the roadmap.
  - [x] Document repo and issue results.
- [x] Complete Phase 1 contract freeze.
  - [x] Verify Phase 1 GitHub issues `AF-001` through `AF-005` are open and scoped to `phase:p1`.
  - [x] Add route/API, queue, binding, and environment contract.
  - [x] Add D1 schema/repository contract and ordered initial migration draft.
  - [x] Add canonical feed item, RSS, JSON Feed, NDJSON, webhook, and MCP output contracts with samples.
  - [x] Add Clerk auth, invite-code, API-key, read-token, and webhook signature contract.
  - [x] Add AI/NVIDIA NIM provider, scaffold draft, embedding, Vectorize, and semantic rule contract.
  - [x] Add repeatable contract validation script.
  - [x] Verify `npm run verify:contracts`, SQLite migration parse, and `npm run build`.
  - [x] Commit, push, and close GitHub Phase 1 issues.
- [ ] Execute Wave 2 issue `AF-006`: Cloudflare Worker + React Router foundation.
  - [x] Confirm GitHub issue #7 scope, branch, dependencies, and allowed edit surface.
  - [x] Load Cloudflare Wrangler/Workers guidance and verify current Wrangler schema.
  - [x] Add `wrangler.jsonc` with Worker static assets, observability, cron, Durable Object, D1, KV, R2, Queue, Vectorize, Browser Rendering, and beta env bindings.
  - [x] Add Worker entry with smoke API, health, scheduled, queue, and Durable Object exports only.
  - [x] Add React Router app shell without implementing dashboard business logic.
  - [x] Generate Worker environment types with `wrangler types`.
  - [x] Document env binding contract and local commands.
  - [x] Verify `npm run build`, `npm run verify:contracts`, `wrangler types --check`, and local Worker smoke routes.
  - [x] Commit, push branch, and update GitHub issue #7 with evidence.
- [ ] Lock MVP scope after user review.
- [ ] Scaffold application.
- [ ] Implement ingestion, enrichment, retrieval, RSS/API/MCP-style delivery, dashboard, and embeds.
- [ ] Verify with tests, local runtime checks, and browser checks.
  - [x] Run local preview/config validation for AF-006 Worker foundation on 2026-06-05.
    - [x] Verify generated Worker types, contracts, build, smoke script, deploy dry-run, startup profile, and D1 migration parse.
    - [x] Start local Worker/Vite preview server and test API/Worker/SPA/reserved routes.
    - [x] Fix and verify local scheduled-handler preview routing.
    - [x] Browser-preview desktop, tablet, and mobile viewport states with console/network checks.
    - [x] Document evidence and any caveats.
  - [x] Execute Wave 2 issue `AF-022`: D1 repository layer and beta limit enforcement.
    - [x] Add shared D1 query helpers, repository errors, JSON helpers, and ID helpers.
    - [x] Implement typed repositories for tenants, invite codes, topics, feeds, sources, rules, items, snapshots, jobs, receipts, API keys, read tokens, webhooks, and widgets.
    - [x] Enforce beta feed count, source count, retained item, refresh cadence, and delivery config limits at repository write boundaries.
    - [x] Add deterministic seed helpers for local preview/tests.
    - [x] Add repository tests against the actual D1 migration using a SQLite-backed D1 adapter.
    - [x] Verify repository tests, contract validation, Worker types, migration parse, build, and Worker smoke.
  - [x] Execute Wave 2 issue `AF-023`: queue schemas, idempotency, and local queue fixtures.
    - [x] Add versioned queue job envelope and payload validation.
    - [x] Add idempotency key builders for refresh, extraction, enrichment, embedding, snapshot, and webhook jobs.
    - [x] Add retryable, terminal, duplicate, and operator-action-required failure classification.
    - [x] Add deterministic queue fixture helpers.
    - [x] Wire Worker queue handler to validate, persist, ack, or retry messages.
    - [x] Add queue smoke route and update Worker smoke script.
    - [x] Add queue tests for schema validation, idempotency, failure classification, duplicate handling, poison messages, and missing-feed operator cases.
- [ ] Add review/results section.

### Review Results - AF-022 D1 Repository Layer

- Added `worker/db/*` helpers for repository errors, IDs, JSON encoding, and D1 query execution.
- Added `worker/repositories/*` modules covering tenants, invite codes, topics, feeds, sources, rules, items, snapshots, jobs, receipts, API keys/read tokens, webhooks, widgets, and deterministic seeds.
- Added `tests/repositories/repositories.test.ts`, which executes `migrations/0001_initial.sql` against Node SQLite and verifies repositories through a D1-style adapter.
- Added `npm run test:repositories`.
- Beta limits are enforced at write boundaries for feeds per tenant, sources per feed, retained active items per feed, refresh cadence, and delivery configs per feed.
- Validation passed:
  - `npm run test:repositories`
  - `npm run verify:contracts`
  - `npm run types:worker:check`
  - `sqlite3 :memory: < migrations/0001_initial.sql`
  - `npm run build`
  - `AGENTFOUNT_SMOKE_PORT=8792 npm run smoke:worker`

### Review Results - AF-023 Queue Job Runtime

- Added `worker/queues/*` modules for schema validation, idempotency keys, failure classification, fixtures, smoke payloads, and batch handling.
- Updated `worker/index.ts` so the queue handler validates and persists accepted jobs, acks malformed poison messages, acks duplicate idempotency messages, and retries only retryable failures.
- Added `/api/v1/_smoke/queue-jobs` and updated `scripts/smoke-worker.mjs` to check it.
- Added `tests/queues/queue-jobs.test.ts` plus shared `tests/support/sqlite-d1.ts` for migration-backed D1 tests.
- Added `npm run test:queues`.
- Validation passed:
  - `npm run test:queues`
  - `npm run test:repositories`
  - `npm run verify:contracts`
  - `npm run types:worker:check`
  - `sqlite3 :memory: < migrations/0001_initial.sql`
  - `npm run build`
  - `AGENTFOUNT_SMOKE_PORT=8793 npm run smoke:worker`

### Review Results - 2026-06-05 Local Preview And Config Test

- Preview server is running at `http://127.0.0.1:8787/` with the Cloudflare Vite runtime.
- `npm run types:worker:check` passed with `worker-configuration.d.ts` up to date.
- `npm run verify:contracts` passed: 13 files, 21 tables, 5 JSON samples.
- `sqlite3 :memory: < migrations/0001_initial.sql` passed.
- `npm run build` passed. The known parent-vault `astro/tsconfigs/strict` warning remains, but the local TypeScript and Cloudflare Vite builds complete.
- `npm run smoke:worker` passed for `/healthz`, `/api/v1/_smoke`, `/api/v1/_smoke/feed-coordinator`, and `/`.
- Live route tests passed for `/healthz`, `/api/v1/_smoke`, `/api/v1/_smoke/feed-coordinator`, reserved `/api/v1/feeds`, `/webhooks/clerk`, `/mcp/resources`, `/`, `/invite`, and `/brand/hero-atmosphere.png`.
- Scheduled preview routing initially fell through to static assets; fixed by adding `/__scheduled` to Worker-first routing and implementing a scheduled smoke endpoint that records `scheduled_tick`.
- `GET /__scheduled?cron=*/15%20*%20*%20*%20*` now returns JSON `ok: true` on both the Vite preview runtime and `wrangler dev --test-scheduled`.
- Browser preview passed at 1440x1000, 768x1024, and 390x844. Console result: 0 errors, 0 warnings. Network result: no failed non-static requests. Invite navigation to `/#invite` works.
- `npx wrangler deploy --dry-run` passed and listed D1, KV, R2, Queue, Vectorize, Browser Run, Durable Object, Assets, and env var bindings.
- `npx wrangler check startup` passed. It is an alpha command and generates a local CPU profile that was removed after verification.
- Caveat: Cloudflare reports Vectorize Index bindings are not supported in local development unless configured with `remote: true`; this is expected and does not block AF-006 smoke routes because the Worker does not call Vectorize yet.

### Review Results - AF-006 Cloudflare Worker Foundation

- `npm run types:worker` passed and generated `worker-configuration.d.ts` from `wrangler.jsonc`.
- `npm run types:worker:check` passed with generated types up to date.
- `npm run verify:contracts` passed: 13 files, 21 tables, 5 JSON samples.
- `npm run build` passed through TypeScript and Cloudflare Vite builds. The known parent-vault `astro/tsconfigs/strict` warning still appears, but the local build completes.
- `npm run smoke:worker` passed against `http://127.0.0.1:8787` for `/healthz`, `/api/v1/_smoke`, `/api/v1/_smoke/feed-coordinator`, and `/`.
- `npx wrangler deploy --dry-run` passed using the generated `dist/agentfount/wrangler.json` deploy config and confirmed the expected D1, KV, R2, Queue, Vectorize, Browser Run, Durable Object, Assets, and var bindings.

### Product Thesis
Build a public beta SaaS inspired by rss.app, but differentiated around agent-ready information delivery:

- Users define sources, topics, and delivery contracts.
- The system turns websites, RSS feeds, and topic searches into normalized feeds.
- AI assists with feed scaffolding, source discovery, topic expansion, extraction rules, summaries, tags, and routing.
- Embeddings make feeds queryable and semantically filterable, not only chronological.
- Outputs are designed for humans and agents: hosted RSS/Atom/JSON/NDJSON feeds, webhooks, embeddable widgets, and a minimal MCP-compatible tool/resource surface.
- The product competes with rss.app on feed generation/widgets, but wins on reliable data contracts for AI workflows.

### Current Stack Decision
- Runtime and hosting: Cloudflare Workers.
- Frontend: React Router framework mode on Cloudflare Workers, unless implementation discovery shows a better Cloudflare-native fit; Worker-served static delivery is acceptable if the dashboard is simpler than expected.
- Auth: Clerk with React Router SDK for dashboard sessions and `@clerk/backend` verification for API workers, including audience and authorized-party checks.
- Database: Cloudflare D1 for tenants, feeds, sources, items, rules, delivery configs, API keys, and job metadata.
- Queueing: Cloudflare Queues for fetch/enrichment/delivery jobs.
- Coordination: one `FeedCoordinator` Durable Object per feed for refresh serialization, idempotency, dedupe of concurrent rebuilds, backoff, and rebuild ordering. Do not use one global Durable Object.
- Storage: R2 for rendered feed snapshots, raw source snapshots, extraction receipts, generated export archives, and widget/media cache.
- Cache: KV or Cache API for hot feed metadata, public RSS/JSON/widget responses, read tokens, and stale-while-rebuild behavior.
- Semantic layer: Cloudflare Vectorize behind a beta flag for semantic dedupe, topic matching, and semantic filtering.
- AI and embeddings: NVIDIA NIM inference plus a custom provider abstraction for summaries, topic expansion, extraction rule proposals, feed scaffolding, and embeddings. Initial embedding candidates to poll/evaluate include `nvidia/nv-embedqa-e5-v5` and `nvidia/llama-3.2-nv-embedqa-1b-v2`, with selection based on availability, latency, cost, dimensions, retrieval quality, and NIM list freshness.
- CLI/deploy: Wrangler with JSONC config, generated Worker types, observability enabled, recent compatibility date, and no hardcoded secrets.

### Competitor Surface To Match
Based on current public rss.app help material:

- Generate feeds from websites and social/source URLs.
- Manage feeds, bundles, and collections.
- Customize filters: whitelist/blacklist terms, hide posts, block domains, text cleanup, pin posts.
- Display content through widgets: carousel, news wall, list, ticker, magazine/feed-style embeds.
- Send alerts through Slack, Discord, email digests, and webhooks.
- Provide API access for programmatic integrations.
- Support translation and AI-style briefing as higher-tier intelligence features.

### Moat Surface To Build
- Agent feed contracts: every feed exposes stable RSS, JSON, NDJSON/replay, webhook, and minimal MCP-compatible tool/resource surfaces.
- AI feed scaffolder: user enters a topic/use case; system proposes sources, keywords, exclusion rules, refresh cadence, output schema, and delivery targets.
- Embedding-driven filtering: include/exclude by semantic intent, not only exact keywords.
- Topic memory: system learns useful/low-signal sources per topic from hide/pin/block actions.
- Delivery profiles: one feed can emit different outputs for humans, websites, agents, Discord/Slack, and research pipelines.
- Receipts and provenance: every item keeps source URL, fetched timestamp, extraction confidence, transformation steps, and summary provenance.
- Evaluation harness: feeds can be scored for freshness, duplicate rate, extraction quality, and relevance.

### MVP V1 Scope
- Invite-code gated public beta through Clerk.
- Individual accounts only in MVP; no teams/orgs until after beta proof.
- Product/domain: AgentFount at `agentfount.space`.
- Bounded beta limits:
  - 10 feeds per user.
  - 5 sources per feed.
  - 100 retained items per feed.
  - Minimum 15-minute refresh interval.
  - No custom extraction plugins.
  - No billing in MVP.
  - No real-time streams in MVP.
- Dashboard:
  - Create topic feed from URL(s), RSS feed(s), or plain-language topic.
  - Feed list with status, freshness, source count, item count, and last error.
  - Feed detail with item preview, raw source links, filters, refresh history, and public output URLs.
- Feed engine:
  - Detect native RSS/Atom on web pages.
  - Parse RSS/Atom.
  - Scrape static HTML with metadata extraction.
  - Include Cloudflare Browser Rendering in MVP as a fallback only when static extraction fails.
  - Normalize items to a canonical schema.
  - Deduplicate by canonical URL and content hash.
  - Generate RSS XML and JSON feed output.
- AI scaffolding:
  - Turn a topic prompt into a draft feed configuration.
  - Suggest source candidates, keywords, exclusions, and delivery profile.
  - Require user approval before creating external fetch jobs at scale.
- Embeddings:
  - Embed normalized item title/summary/content excerpt.
  - Store vectors for semantic search/filtering.
  - Support initial semantic include/exclude rule on feed items.
- Delivery:
  - Public RSS endpoint.
  - Public JSON endpoint.
  - NDJSON/replay cursor endpoint for agent event consumption.
  - Minimal remote MCP-compatible endpoint for feed creation, extraction testing, and item querying.
  - Embeddable list/ticker/news-wall widget.
  - Webhook delivery foundation.
  - Feed privacy defaults: published feeds are public by slug; private feeds require a read token or scoped API key.
- Operational controls:
  - Manual refresh.
  - Queue-backed refresh worker.
  - Per-feed concurrency guard.
  - Structured logs and job receipts.

### Deferred Until After MVP
- Full social platform scraping.
- Always-on browser-rendered scraping for JavaScript-heavy pages.
- Translation at scale.
- Billing/Stripe tiers.
- Slack/Discord/Telegram apps beyond webhook-compatible delivery.
- Full mature MCP server package beyond the minimal beta tools/resources.
- Enterprise source governance and team roles.

### Architecture Plan
- `app/`: React Router routes, loaders/actions, Clerk provider, dashboard UI, public pages.
- `workers/app.ts`: Cloudflare Worker entry, framework integration, scheduled handler, queue consumer exports.
- `workers/api.ts`: authenticated control-plane API; verifies Clerk/API-key identity; writes D1; enqueues jobs.
- `workers/feed.ts`: public delivery plane for RSS, JSON, and embeds; reads KV/R2 first and D1 as fallback.
- `workers/ingest.ts`: queue consumer; fetches sources, normalizes items, dedupes, writes D1/R2/KV.
- `workers/scheduler.ts`: cron worker; scans due feeds and enqueues refreshes.
- `workers/webhooks.ts`: Clerk webhook sync and future delivery webhooks.
- `src/durable-objects/feed-coordinator.ts`: per-feed lock, idempotency, rebuild ordering, and backoff.
- `worker-configuration.d.ts`: generated by Wrangler; do not hand-write binding types.
- `src/lib/auth`: Clerk server auth helpers and tenant ownership checks.
- `src/lib/db`: D1 queries, migrations, typed repository functions.
- `src/lib/feed-engine`: RSS discovery, parsing, HTML extraction, normalization, dedupe, XML/JSON rendering.
- `src/lib/scaffolder`: prompt-to-feed-plan workflow, source proposal, rule proposal, guardrails.
- `src/lib/enrichment`: summaries, tags, embedding requests, provider abstraction.
- `src/lib/delivery`: public feed renderers, webhook sender, widget config/render helpers.
- `src/lib/jobs`: queue payload schemas, refresh runner, retry/error policy.
- `src/lib/evals`: quality checks for freshness, duplicates, relevance, extraction confidence.
- `migrations/`: D1 schema migrations.
- `tests/`: Vitest and Cloudflare worker pool tests.
- `e2e/`: Playwright checks for app flows and responsive widgets.

### Data Model Draft
- `tenants`: Clerk user owner, plan, beta status, invite-code provenance.
- `tenant_members`: individual Clerk user membership mapping; org/team fields are deferred.
- `topics`: user-defined topic intent, source discovery hints, scaffold status.
- `api_keys`: hashed keys, scopes, last used, revoked status.
- `feeds`: tenant, topic, name, slug, description, status, output visibility, refresh cadence.
- `sources`: feed, source URL, source type, discovery metadata, health status.
- `feed_rules`: feed, rule type, mode, value, semantic flag, enabled state.
- `feed_items`: feed/source, canonical URL, title, summary, content excerpt, author, image, published time, fetched time, hash, status.
- `feed_snapshots`: rendered RSS/JSON/embed snapshot location, ETag, generated time, stale state.
- `item_embeddings`: item id, vector id, embedding model, created time.
- `bundles`: merged feed outputs across feeds.
- `widgets`: feed/bundle, layout, theme settings, public token.
- `refresh_runs`: per-feed refresh run status, started/finished timestamps, error and counts.
- `refresh_jobs`: queued job payload metadata, attempts, idempotency key, dead-letter state.
- `webhooks`: endpoint URL, signing secret reference, event types, delivery stats.

### API And Output Contracts
- `GET /f/:feedSlug/rss.xml`: public RSS output.
- `GET /f/:feedSlug/feed.json`: public JSON Feed output.
- `GET /f/:feedSlug/events.ndjson`: append/replay-friendly agent event stream.
- `GET /f/:feedSlug.xml`: shorter public RSS output.
- `GET /f/:feedSlug.json`: shorter public JSON output.
- `GET /embed/:widgetToken`: public widget render.
- `GET /embed/:feedSlug.js`: embeddable script.
- `GET /embed/:feedSlug.html`: iframe-compatible embed.
- `GET /healthz`: runtime health.
- `POST /webhooks/clerk`: Clerk user/org sync.
- `GET /api/v1/feeds`: authenticated feed list.
- `POST /api/v1/feeds`: create feed from explicit config.
- `POST /api/v1/feeds/scaffold`: AI-assisted feed draft from topic/use case.
- `POST /api/v1/feeds/:id/refresh`: enqueue refresh.
- `GET /api/v1/feeds/:id/items`: paginated item retrieval.
- `POST /api/v1/search`: semantic retrieval across authorized feed items.
- Private feed reads require a read token or scoped API key; published feeds are public by slug.
- MVP MCP-style workflows:
  - `create_feed`
  - `test_extraction`
  - `query_items`
  - `subscribe_webhook`
  - `summarize_cluster`
- MVP MCP-style resources:
  - `feed://`
  - `item://`
  - `topic://`
  - `source://`

### Verification Plan
- Unit:
  - RSS/Atom parser fixtures.
  - HTML metadata extraction fixtures.
  - URL canonicalization and item hashing.
  - Keyword and semantic rule behavior.
  - XML/JSON feed generation.
- Integration:
  - Create feed -> enqueue refresh -> persist items -> generate public RSS/JSON.
  - Scaffold topic -> approve config -> create feed.
  - Widget config -> public embed render.
  - Clerk-authenticated route blocks unauthorized tenant access.
- Cloudflare:
  - `wrangler types`.
  - `wrangler check`.
  - `tsc --noEmit`.
  - Worker pool tests for D1/Queue/Durable Object behavior.
  - Scheduled handler test through local `wrangler dev --test-scheduled`.
  - Auth tests for missing token, invalid Clerk token, wrong audience, wrong authorized party, API key hashing, and tenant boundaries.
  - Feed delivery tests for ETag, `Cache-Control`, stale-while-rebuild, KV/R2 fallback, and private feed read-token rotation.
- Browser:
  - Dashboard at 320px, 768px, 1024px, 1440px.
  - Create feed flow.
  - Feed detail refresh/status behavior.
  - Public widget render and embed preview.

### Resolved Product Decisions
- Beta gate: invite codes.
- First demos: URL-to-agent-feed, semantic topic feed, and MCP/webhook agent delivery all ship in MVP.
- Source types: websites and native RSS only in MVP; social media sources are deferred.
- Privacy default: feeds can be public by slug; private feeds use read tokens or scoped API keys.
- AI/embedding provider: NVIDIA NIM inference plus custom embedding provider abstraction.
- MCP: hard MVP requirement.
- Tenant model: individual accounts only first.
- Browser rendering: include Cloudflare Browser Rendering in MVP but use only as a fallback when static extraction fails.
- Billing: no billing in beta.

### Remaining Decisions
- Final approved visual direction after moodboard review.
- Exact minimum MCP transport and auth details for public beta.
- NVIDIA NIM model polling/evaluation method and first production embedding model.
- Free beta limits for AI scaffold runs, embedding storage, and Browser Rendering fallback use.

### Implementation Tasks
- [ ] Task 1: Finalize product spec and remaining decisions.
- [ ] Task 2: Scaffold React Router + Cloudflare Workers project with Clerk.
- [ ] Task 3: Configure Wrangler, D1, Queues, R2/KV, Vectorize, observability, and local dev.
- [ ] Task 4: Add D1 migrations and typed repository layer.
- [ ] Task 5: Implement feed engine with parser/extractor fixtures.
- [ ] Task 6: Implement queue-backed refresh worker and per-feed concurrency guard.
- [ ] Task 7: Implement dashboard feed creation/list/detail flows.
- [ ] Task 8: Implement public RSS/JSON outputs and cache policy.
- [ ] Task 9: Implement AI feed scaffolder with approval boundary and mocked provider tests.
- [ ] Task 10: Implement embeddings/semantic filtering behind provider abstraction.
- [ ] Task 11: Implement widgets and embed preview.
- [ ] Task 12: Implement API keys, agent-facing API routes, and minimal remote MCP-compatible tool/resource surface.
- [ ] Task 13: Add analytics events tied to decisions: signup, scaffold, feed_created, refresh_succeeded, widget_published, api_key_created, webhook_delivered.
- [ ] Task 14: Run verification and document review results.

### Review
- Plan updated after user clarified the product should be a public beta SaaS with a stronger moat than rss.app: AI-assisted scaffolding, embedding-driven feeds, and agent-consumable delivery.
- Contact sheet generated as deterministic HTML plus PNG export: `docs/design/agentfount-webapp-contact-sheet.html` and `docs/design/agentfount-webapp-contact-sheet.png`.
- Contact sheet covers 13 MVP screens across mobile 390px, tablet 768px, and desktop 1440px; review notes captured in `docs/design/2026-06-04-contact-sheet-review.md`.
- User corrected the visual process: the moodboard and contact sheet do not match closely enough in finish, so the next pass starts with a few high-fidelity screen images and only then translates that visual grammar into HTML.
- Image-first pass generated four successful GPT Image 2 screen references in `~/Downloads/AgentFount/screen-pass-2026-06-04/`; one unrelated AstroLens drift output was quarantined under the `rejected/` folder and not used.
- V2 HTML translation generated as `docs/design/agentfount-image-first-contact-sheet.html` with PNG export `docs/design/agentfount-image-first-contact-sheet.png` at 1800 x 6740.
- Fresh browser console after v2 reload reported 0 errors and 0 warnings; Playwright CLI exported the full-page PNG.
- User corrected the direction again: ignore contact sheets v1/v2 and return to 5-6 brand/media images from the existing branding and moodboard. Responsive screen-size-specific screens should happen later during flow design.
- Brand/media reset pass generated six images in `/Users/sheshnarayaniyer/Downloads/AgentFount/brand-media-pass-2026-06-04/`; no files were quarantined in this pass. Documentation updated in `docs/design/2026-06-04-brand-media-reset-pass.md`.
- Started Figma-style planning pass for screens, integrations, components, modules, and overall brand understanding before app scaffolding.
- Figma-style planning artifact created at `docs/design/2026-06-04-figma-style-screen-component-module-plan.md`, covering Figma pages, variables, components, screens, flows, integrations, module boundaries, QA gates, and implementation order.
- Proceeding with Flow 1, Visitor Topic To Invite, as the first real mobile/tablet/desktop frame pass from the style sheet.
- Flow 1 true-size responsive board created at `docs/design/flow-01-visitor-topic-to-invite-frames.html` with PNG export `docs/design/flow-01-visitor-topic-to-invite-frames.png` at 3000 x 8105. Review notes captured in `docs/design/2026-06-04-flow-01-visitor-topic-to-invite-frame-review.md`.
- Flow 1 verification: local render on port 8767, fresh browser console 0 errors/0 warnings, Playwright full-page PNG export, visual inspection, preview server stopped.
- New attached pasted request asked for an Asme-style React/Vite/Tailwind/framer-motion/lucide single-page landing recreation with liquid glass, serif type, and video sections.
- User corrected the implementation direction: adapt the landing page to AgentFount instead of recreating the prompt literally.
- Implemented a Vite + React + TypeScript + Tailwind landing page for AgentFount with a public beta hero, compact topic capture, Visitor Topic To Invite builder section, contract topology, provenance receipts, delivery endpoints, and invite gate.
- Copied approved AgentFount brand media into `public/brand/` and removed stale Asme recreation sections.
- Verification: `npm install` completed with 0 vulnerabilities. `npm run build` passes; Vite still reports the unrelated parent-vault warning from `../../../tsconfig.json` extending `astro/tsconfigs/strict`.
- Browser verification: local Vite app at `http://127.0.0.1:5173/`; desktop 1440 x 1000, tablet 768 x 1024, and mobile 390 x 844 checked with 0 browser console errors/warnings and no horizontal overflow.
- GitHub repo created and pushed: `https://github.com/Sheshiyer/agentfount`.
- GitHub issue system created with phase/wave/swarm/status/agent labels and 20 execution issues: `AF-000` through `AF-019`, issue numbers `#1` through `#20`.
- The issue map is also persisted locally in `docs/roadmap/github-issue-plan.md`.
- Phase 1 contract freeze completed locally. New contract artifacts live under `docs/contracts/`, with initial D1 migration at `migrations/0001_initial.sql` and validation script `scripts/validate-contracts.mjs`.
- Phase 1 validation evidence: `npm run verify:contracts` passed; `sqlite3 :memory: < migrations/0001_initial.sql` passed; `npm run build` passed with the known unrelated parent-vault Astro tsconfig warning.
- Phase 1 GitHub closeout: `AF-001` through `AF-005` closed as completed. `AF-000` also closed because the repo and issue operating baseline is complete.

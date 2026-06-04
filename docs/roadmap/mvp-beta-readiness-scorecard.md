# AgentFount MVP Beta Readiness Scorecard

Owning issue: `AF-020`

Status: ready for Phase 2 review.

## Business Goal

AgentFount is a public beta SaaS for agent-ready feeds. The first product promise is:

> Describe a topic, website, or monitoring intent, then get a trustworthy feed that humans and agents can consume through RSS, JSON, NDJSON, webhook, widget, and MCP-style outputs.

The beta wedge is not a generic RSS.app clone. The useful moat is the combination of AI-assisted feed scaffolding, source provenance, receipt-backed processing, semantic filtering, private machine access, and delivery contracts that agent workflows can depend on.

## Current Built Scope

The repository currently contains:

- branded AgentFount public landing prototype and visual direction.
- frozen Phase 1 contracts for routes, D1 schema, feed outputs, auth/access, AI/embeddings, and validation.
- D1 initial migration draft.
- GitHub issue graph through `AF-034`.
- Cloudflare Worker + React Router foundation in `AF-006` review.

The repository does not yet contain the real beta product loop. The scorecard below defines the gates that must turn the scaffold into a usable MVP.

## First Beta Path

The first beta path is the minimum user journey that must work before public invite expansion:

1. Visitor lands on `/` and submits a topic, source URL, or native RSS URL.
2. AgentFount creates a public scaffold draft with proposed sources, rules, delivery profiles, and approval boundaries.
3. Visitor redeems an invite and signs in with Clerk.
4. Draft is activated into an owned feed with beta limits enforced.
5. User approves initial sources and rules.
6. Queue-backed refresh runs source discovery, native RSS parsing, static extraction, and Browser Rendering fallback only when static extraction fails.
7. Items normalize into the canonical schema with provenance and receipts.
8. Snapshots publish RSS, JSON Feed, NDJSON, widget, webhook, and MCP beta surfaces as configured.
9. User can inspect a human-readable `/f/:slug` preview and copy machine-consumable URLs.
10. Public feeds are readable by slug; private feeds require a read token or scoped API key.

## Launch Gate Table

Classification meanings:

- `launch-blocking`: required before the first public beta cohort.
- `beta-hardening`: can trail the first cohort only if documented as an operational risk.
- `later`: intentionally post-MVP.

| Gate | Classification | Owner Issue | Supporting Issues | Evidence Before Done |
| --- | --- | --- | --- | --- |
| MVP beta path and release checklist are explicit | launch-blocking | [AF-020](https://github.com/Sheshiyer/agentfount/issues/22) | [AF-006](https://github.com/Sheshiyer/agentfount/issues/7) | Scorecard exists, issue map references are current, launch-blocking rows have one owner issue |
| Clerk session, invite redemption, tenant unlock, and draft activation work fail-closed | launch-blocking | [AF-021](https://github.com/Sheshiyer/agentfount/issues/23) | [AF-004](https://github.com/Sheshiyer/agentfount/issues/5), [AF-007](https://github.com/Sheshiyer/agentfount/issues/8), [AF-008](https://github.com/Sheshiyer/agentfount/issues/9) | Auth tests for missing/invalid/valid sessions, invite state tests, browser check for invite flow |
| D1 repositories own core data writes and beta limits | launch-blocking | [AF-022](https://github.com/Sheshiyer/agentfount/issues/24) | [AF-002](https://github.com/Sheshiyer/agentfount/issues/3), [AF-008](https://github.com/Sheshiyer/agentfount/issues/9) | Repository tests, migration dry run, beta limit boundary tests |
| Queue jobs are typed, idempotent, and locally testable | launch-blocking | [AF-023](https://github.com/Sheshiyer/agentfount/issues/25) | [AF-009](https://github.com/Sheshiyer/agentfount/issues/10), [AF-013](https://github.com/Sheshiyer/agentfount/issues/14) | Queue schema tests, malformed job rejection, retry/idempotency proof |
| Per-feed coordination serializes refresh and snapshot rebuilds | launch-blocking | [AF-024](https://github.com/Sheshiyer/agentfount/issues/26) | [AF-006](https://github.com/Sheshiyer/agentfount/issues/7), [AF-023](https://github.com/Sheshiyer/agentfount/issues/25) | Durable Object concurrency tests, backoff tests, scheduled smoke |
| Public builder creates scaffold drafts and preserves invite handoff context | launch-blocking | [AF-025](https://github.com/Sheshiyer/agentfount/issues/27) | [AF-007](https://github.com/Sheshiyer/agentfount/issues/8), [AF-011](https://github.com/Sheshiyer/agentfount/issues/12), [AF-021](https://github.com/Sheshiyer/agentfount/issues/23) | Browser tests at 390/768/1440, draft API smoke, invalid input states |
| Source discovery and extraction have a fixture/eval corpus before live trust | launch-blocking | [AF-026](https://github.com/Sheshiyer/agentfount/issues/28) | [AF-009](https://github.com/Sheshiyer/agentfount/issues/10), [AF-010](https://github.com/Sheshiyer/agentfount/issues/11), [AF-017](https://github.com/Sheshiyer/agentfount/issues/18) | Fixture eval pass for RSS, Atom, static HTML, malformed sources, Browser Rendering fallback |
| Receipt ledger proves extraction, transform, snapshot, delivery, and access events | beta-hardening | [AF-027](https://github.com/Sheshiyer/agentfount/issues/29) | [AF-013](https://github.com/Sheshiyer/agentfount/issues/14), [AF-014](https://github.com/Sheshiyer/agentfount/issues/15), [AF-018](https://github.com/Sheshiyer/agentfount/issues/19) | Receipt repository/API tests, redaction checks, sample refresh/delivery receipt |
| NIM embedding model selection is evaluated before Vectorize assumptions harden | launch-blocking | [AF-028](https://github.com/Sheshiyer/agentfount/issues/30) | [AF-005](https://github.com/Sheshiyer/agentfount/issues/6), [AF-012](https://github.com/Sheshiyer/agentfount/issues/13) | No-key/mock eval pass, selected model note, dimension compatibility check |
| API keys, read tokens, and public/private output authorization are enforced | launch-blocking | [AF-029](https://github.com/Sheshiyer/agentfount/issues/31) | [AF-004](https://github.com/Sheshiyer/agentfount/issues/5), [AF-013](https://github.com/Sheshiyer/agentfount/issues/14), [AF-015](https://github.com/Sheshiyer/agentfount/issues/16) | Access-control tests for public/private/owner/API-key/revoked-token cases |
| Auth, private feeds, webhooks, and MCP scopes have adversarial regressions | launch-blocking | [AF-030](https://github.com/Sheshiyer/agentfount/issues/32) | [AF-014](https://github.com/Sheshiyer/agentfount/issues/15), [AF-015](https://github.com/Sheshiyer/agentfount/issues/16), [AF-029](https://github.com/Sheshiyer/agentfount/issues/31) | Security suite for wrong owner, bad token, replayed webhook, over-scoped MCP cases |
| Embeddable widget output exists with cache and privacy semantics | beta-hardening | [AF-031](https://github.com/Sheshiyer/agentfount/issues/33) | [AF-003](https://github.com/Sheshiyer/agentfount/issues/4), [AF-013](https://github.com/Sheshiyer/agentfount/issues/14), [AF-029](https://github.com/Sheshiyer/agentfount/issues/31) | Route tests, cache header checks, browser embed sample |
| Human-readable feed preview exists for public and tokenized private feeds | launch-blocking | [AF-032](https://github.com/Sheshiyer/agentfount/issues/34) | [AF-013](https://github.com/Sheshiyer/agentfount/issues/14), [AF-016](https://github.com/Sheshiyer/agentfount/issues/17), [AF-029](https://github.com/Sheshiyer/agentfount/issues/31) | Browser checks for public/private/empty/stale/rebuilding states |
| Public beta surfaces have abuse limits and usage caps | beta-hardening | [AF-033](https://github.com/Sheshiyer/agentfount/issues/35) | [AF-011](https://github.com/Sheshiyer/agentfount/issues/12), [AF-013](https://github.com/Sheshiyer/agentfount/issues/14), [AF-022](https://github.com/Sheshiyer/agentfount/issues/24) | Limit boundary tests, over-limit response checks, normal flow smoke |
| Cloudflare deployment has CI and environment validation gates | launch-blocking | [AF-034](https://github.com/Sheshiyer/agentfount/issues/36) | [AF-006](https://github.com/Sheshiyer/agentfount/issues/7), [AF-017](https://github.com/Sheshiyer/agentfount/issues/18), [AF-018](https://github.com/Sheshiyer/agentfount/issues/19) | CI run or CLI-equivalent evidence, Wrangler validation, dry-run deploy, secret redaction check |

## First Build Wave After AF-020

After this scorecard is reviewed, the first implementation wave should run these owner issues:

| GitHub Issue | Task | Why It Runs First |
| --- | --- | --- |
| [#23](https://github.com/Sheshiyer/agentfount/issues/23) | `AF-021` Clerk, invite redemption, draft activation | Public beta cannot activate drafts without auth and invite state |
| [#24](https://github.com/Sheshiyer/agentfount/issues/24) | `AF-022` D1 repositories and beta limits | All runtime features need safe persistence and limit enforcement |
| [#25](https://github.com/Sheshiyer/agentfount/issues/25) | `AF-023` queue jobs and idempotency | Refresh, extraction, snapshots, and delivery need a shared job envelope |
| [#27](https://github.com/Sheshiyer/agentfount/issues/27) | `AF-025` public scaffold drafts and invite handoff | This turns the branded landing into a real beta entry path |

`AF-024` should follow once `AF-023` establishes the queue envelope. `AF-027` should follow once there is at least one refresh/delivery path to write real receipts against.

## Broad Issues Split Into Executable Gaps

| Broad Roadmap Issue | Gap Issue | Split Rationale |
| --- | --- | --- |
| [AF-007](https://github.com/Sheshiyer/agentfount/issues/8) public landing to invite activation | [AF-025](https://github.com/Sheshiyer/agentfount/issues/27) | Separates visual route work from persistent draft creation and invite handoff |
| [AF-008](https://github.com/Sheshiyer/agentfount/issues/9) dashboard shell | [AF-021](https://github.com/Sheshiyer/agentfount/issues/23), [AF-022](https://github.com/Sheshiyer/agentfount/issues/24) | Dashboard depends on auth identity and typed data writes before UI depth |
| [AF-009](https://github.com/Sheshiyer/agentfount/issues/10) ingestion | [AF-023](https://github.com/Sheshiyer/agentfount/issues/25), [AF-024](https://github.com/Sheshiyer/agentfount/issues/26), [AF-026](https://github.com/Sheshiyer/agentfount/issues/28) | Ingestion needs queue contracts, per-feed coordination, and fixtures before live behavior |
| [AF-012](https://github.com/Sheshiyer/agentfount/issues/13) embeddings | [AF-028](https://github.com/Sheshiyer/agentfount/issues/30) | Model choice and Vectorize dimensions must be proven before item embedding storage hardens |
| [AF-013](https://github.com/Sheshiyer/agentfount/issues/14) feed outputs | [AF-029](https://github.com/Sheshiyer/agentfount/issues/31), [AF-031](https://github.com/Sheshiyer/agentfount/issues/33), [AF-032](https://github.com/Sheshiyer/agentfount/issues/34) | Output generation, access control, widgets, and human preview have separate lock zones |
| [AF-017](https://github.com/Sheshiyer/agentfount/issues/18) QA and CI | [AF-030](https://github.com/Sheshiyer/agentfount/issues/32), [AF-034](https://github.com/Sheshiyer/agentfount/issues/36) | Security regressions and deploy gates need explicit owners |
| [AF-018](https://github.com/Sheshiyer/agentfount/issues/19) observability and receipts | [AF-027](https://github.com/Sheshiyer/agentfount/issues/29) | Receipt ledger is a product moat and should not be buried inside generic observability |
| [AF-019](https://github.com/Sheshiyer/agentfount/issues/20) launch/business system | [AF-020](https://github.com/Sheshiyer/agentfount/issues/22), [AF-033](https://github.com/Sheshiyer/agentfount/issues/35) | Launch needs both a release gate and public-beta abuse controls |

## Release Evidence Checklist

A beta release is not ready until the launch-blocking gates above have this evidence attached to their issues or PRs.

### Browser Evidence

- `/` public landing and builder work at 390, 768, and 1440 widths.
- `/invite` covers valid, invalid, expired, revoked, loading, and redeemed states.
- `/app` redirects or renders correctly for signed-out, beta-locked, and beta-unlocked users.
- `/f/:slug` covers public, private with token, private without token, empty, stale, rebuilding, and failed-source states.
- Console and failed-network checks are reviewed for each browser pass.

### API And Route Smoke Evidence

- `/healthz` returns healthy runtime state.
- `POST /api/v1/feeds/scaffold` creates a draft and rejects malformed/abusive input.
- Invite redemption creates or unlocks a tenant without billing assumptions.
- Feed creation writes tenant/feed/source/rule rows through repositories.
- RSS, JSON Feed, NDJSON, widget, webhook test, and MCP beta routes return contract-shaped responses or contract-shaped errors.

### Queue, Durable Object, And Scheduled Evidence

- Queue payload schemas reject malformed jobs.
- Idempotency prevents duplicate refresh/snapshot/delivery work.
- Scheduled handler enqueues only due feeds.
- FeedCoordinator serializes concurrent refresh requests per feed.
- Backoff prevents failing sources from hot-looping.

### Auth, Privacy, And Security Evidence

- Missing Clerk config or secret env values fail closed.
- Missing/invalid/wrong-audience Clerk tokens are denied.
- Private feeds cannot leak titles, source URLs, item content, receipts, or delivery links without read token or scoped API key.
- Read tokens, API keys, invite codes, webhook secrets, and signing secrets are hashed or redacted.
- Webhook replay and MCP over-scope attempts fail.

### Feed Output Evidence

- RSS XML validates against a fixture feed.
- JSON Feed fixture matches the frozen contract.
- NDJSON cursor stream has deterministic event shape and replay behavior.
- Cache headers and ETags are correct for public and private output routes.
- Canonical item fields include provenance, extraction confidence, relevance, and receipt references.

### AI And Embedding Evidence

- Scaffold draft follows the frozen `ScaffoldDraft` contract.
- External refresh jobs are blocked until invite and user approval.
- NIM embedding evaluation runs in no-key/mock mode and records selected model assumptions.
- Vectorize dimension and metadata assumptions match the selected model.
- Provider failures record safe receipts and do not block raw RSS/JSON delivery.

### Deployment Evidence

- `npm run build` passes.
- `npm run verify:contracts` passes.
- Worker smoke checks pass locally.
- D1 migration dry run passes.
- Wrangler validation or deploy dry-run passes.
- CI or CLI-equivalent evidence proves env/binding validation without leaking secrets.

## Out Of Scope For MVP

- billing and paid plan enforcement.
- organization/team accounts.
- full social-media scraping.
- always-on Browser Rendering.
- app-store integrations for Slack, Discord, or Telegram beyond webhook-compatible delivery.
- full mature MCP server package beyond minimal beta tools/resources.

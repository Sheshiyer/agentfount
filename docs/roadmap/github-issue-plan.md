# AgentFount GitHub Issue Plan

Generated from the AgentFount product plan, brand docs, Flow 1 design pass, and Swarm Architect issue-mapping rules.

## Discovery Summary

- Planning depth: standard, with issue-level execution contracts.
- Delivery mode: production beta from a branded prototype.
- Release model: phased rollout.
- Quality bar: tests, browser checks, Cloudflare local verification, security/auth review, and issue evidence before done.
- Team topology: solo lead with multi-agent lanes.
- Constraints: Cloudflare + Clerk, invite-code beta, no billing in beta, individual accounts first, websites and native RSS first, social deferred.

## Ownership Model

| Concern | Owner role | Agent lane | Notes |
| --- | --- | --- | --- |
| Planning and issue graph | Planner / orchestrator | Craft / Codex | Owns contracts, issue dependencies, wave close |
| UI and app implementation | UI / app agent | Codex | Owns React app, dashboard, public flows |
| Cloud and backend | Cloud / backend agent | Copilot / Codex | Owns Workers, D1, Queues, DO, R2/KV |
| AI and retrieval | AI platform agent | Codex / Gemini | Owns NIM provider, embeddings, Vectorize |
| Validation | QA / validation agent | Gemini / Codex | Owns tests, browser checks, adversarial cases |
| Business and launch | Growth / ops agent | Craft | Owns beta motion, positioning, docs, launch assets |

## Phase Map

### Phase 0 - Repo and orchestration foundation

Goal: Create the GitHub system of record and a safe execution baseline.

Exit criteria:

- GitHub repo exists.
- README and roadmap are committed.
- labels and issues exist.
- local build remains green.

### Phase 1 - Contract freeze and app foundation

Goal: Freeze the contracts that allow UI, backend, AI, and delivery work to proceed safely.

Exit criteria:

- route map, data model, queue contracts, feed item schema, output contracts, env contract, and validation baseline exist.

### Phase 2 - MVP implementation

Goal: Build the invite-gated AgentFount beta across public flow, dashboard, ingestion, AI scaffolding, semantic filtering, and delivery outputs.

Exit criteria:

- create feed flow works end to end with mocked/scoped real providers.
- RSS, JSON, NDJSON, webhook foundation, and MCP beta endpoints are implemented.

### Phase 3 - Hardening, beta launch, and business system

Goal: harden security, observability, reliability, and launch operations.

Exit criteria:

- deployment path is proven.
- beta users can onboard by invite.
- operational dashboards and launch assets exist.

## Wave Layout

### Wave 0 - GitHub baseline

Focus: repository, README, issue system, and labels.

### Wave 1 - Contract freeze

Focus: app routes, data schema, API contracts, output schemas, env contract, validation baseline.

Completion status: complete on 2026-06-04.

Evidence:

- `docs/contracts/README.md`
- `docs/contracts/routes-and-api.md`
- `docs/contracts/d1-schema-and-repositories.md`
- `docs/contracts/feed-output-contract.md`
- `docs/contracts/auth-access-contract.md`
- `docs/contracts/ai-embedding-contract.md`
- `docs/contracts/validation-baseline.md`
- `migrations/0001_initial.sql`
- `docs/contracts/samples/*.json`
- `npm run verify:contracts` passed.
- `sqlite3 :memory: < migrations/0001_initial.sql` passed.
- `npm run build` passed with the known unrelated parent-vault Astro tsconfig warning.
- GitHub issues `AF-001` through `AF-005` are closed as completed.

### Wave 2 - Parallel build lanes

Focus: UI, backend, AI, delivery, and auth swarms on isolated branches/worktrees.

Gate status: expanded by `AF-020` into an MVP beta readiness scorecard.

Scorecard:

- `docs/roadmap/mvp-beta-readiness-scorecard.md`
- https://github.com/Sheshiyer/agentfount/issues/22

### Wave 3 - Integration and first beta loop

Focus: end-to-end feed creation, first refresh, public outputs, and invite activation.

### Wave 4 - Hardening and launch

Focus: security, observability, rate limits, docs, beta launch operations, and growth.

## Issue Map

| ID | Issue Title | Phase | Wave | Swarm | Owner | Dependencies |
| --- | --- | --- | --- | --- | --- | --- |
| AF-000 | Establish repo, README, labels, and issue operating model | p0 | w0 | planning | Planner | none |
| AF-001 | Freeze MVP product contracts and route inventory | p1 | w1 | planning | Planner | AF-000 |
| AF-002 | Define D1 schema, migrations, and repository contracts | p1 | w1 | backend | Cloud/backend | AF-001 |
| AF-003 | Define feed item schema and RSS/JSON/NDJSON output contracts | p1 | w1 | delivery | Cloud/backend | AF-001 |
| AF-004 | Define Clerk auth, invite-code, API-key, and read-token contract | p1 | w1 | auth | Cloud/backend | AF-001 |
| AF-005 | Define AI/NVIDIA NIM provider and embedding contract | p1 | w1 | ai | AI platform | AF-001 |
| AF-006 | Create Cloudflare Worker and React Router foundation | p2 | w2 | infra | Cloud/backend | AF-001, AF-004 |
| AF-007 | Build public landing to invite activation route flow | p2 | w2 | frontend | UI/app | AF-001, AF-004 |
| AF-008 | Build authenticated app shell and feed dashboard | p2 | w2 | frontend | UI/app | AF-001, AF-002, AF-004 |
| AF-009 | Implement source discovery, RSS parsing, and static extraction | p2 | w2 | ingestion | Cloud/backend | AF-002, AF-003 |
| AF-010 | Add Browser Rendering fallback after static extraction failure | p2 | w2 | ingestion | Cloud/backend | AF-009 |
| AF-011 | Implement AI feed scaffolder with approval boundary | p2 | w2 | ai | AI platform | AF-005, AF-007 |
| AF-012 | Implement embeddings, Vectorize storage, and semantic filters | p2 | w2 | ai | AI platform | AF-005, AF-009 |
| AF-013 | Implement feed snapshots and public RSS/JSON/NDJSON endpoints | p2 | w2 | delivery | Cloud/backend | AF-003, AF-009 |
| AF-014 | Implement webhook delivery foundation and signing receipts | p2 | w2 | delivery | Cloud/backend | AF-003, AF-013 |
| AF-015 | Implement minimal MCP beta tools and resources | p2 | w2 | delivery | Cloud/backend | AF-003, AF-013 |
| AF-016 | Add feed detail, sources, rules, delivery, and MCP UI screens | p2 | w3 | frontend | UI/app | AF-008, AF-011, AF-013 |
| AF-017 | Add testing, fixtures, browser checks, and CI baseline | p3 | w3 | qa | Validation | AF-006, AF-009, AF-013 |
| AF-018 | Add observability, receipts, logs, and beta admin operations | p3 | w4 | ops | Cloud/backend | AF-013, AF-014, AF-017 |
| AF-019 | Build launch/business system: positioning, invite ops, beta funnel, docs | p3 | w4 | business | Growth/ops | AF-000, AF-007 |
| AF-020 | Define MVP beta readiness scorecard and release gate | p2 | w2 | planning | Planner | AF-001, AF-002, AF-003, AF-004, AF-005, AF-006 |
| AF-021 | Implement Clerk runtime, invite redemption, and draft activation | p2 | w2 | auth | Cloud/backend | AF-004, AF-006, AF-007, AF-008 |
| AF-022 | Build D1 repository layer and beta limit enforcement | p2 | w2 | backend | Cloud/backend | AF-002, AF-006, AF-008 |
| AF-023 | Add queue job schemas, idempotency keys, and local queue fixtures | p2 | w2 | backend | Cloud/backend | AF-001, AF-002, AF-006, AF-009, AF-013 |
| AF-024 | Implement FeedCoordinator locking, backoff, and rebuild ordering | p2 | w2 | infra | Cloud/backend | AF-006, AF-009, AF-013, AF-023 |
| AF-025 | Persist public scaffold drafts and hand off to invite activation | p2 | w2 | frontend | UI/app | AF-007, AF-011, AF-021 |
| AF-026 | Build source discovery fixture corpus and extraction eval cases | p2 | w2 | qa | Validation | AF-003, AF-009, AF-010, AF-017 |
| AF-027 | Implement receipt ledger for extraction, transform, and delivery proof | p2 | w2 | ops | Cloud/backend | AF-003, AF-009, AF-013, AF-014, AF-018 |
| AF-028 | Add NIM embedding model evaluation and selection harness | p2 | w2 | ai | AI platform | AF-005, AF-012 |
| AF-029 | Implement API keys, read tokens, and private feed enforcement | p2 | w2 | delivery | Cloud/backend | AF-004, AF-013, AF-015, AF-021 |
| AF-030 | Add security regressions for auth, private feeds, webhooks, and MCP scopes | p2 | w3 | qa | Validation | AF-014, AF-015, AF-017, AF-021, AF-029 |
| AF-031 | Build embeddable widget routes and cache contract | p2 | w3 | delivery | UI/app | AF-003, AF-013, AF-016, AF-029 |
| AF-032 | Implement human-readable public feed preview route | p2 | w3 | frontend | UI/app | AF-013, AF-016, AF-029 |
| AF-033 | Add beta rate limiting, abuse controls, and usage caps | p3 | w4 | ops | Cloud/backend | AF-011, AF-013, AF-018, AF-022 |
| AF-034 | Add Cloudflare deployment pipeline and environment validation gates | p3 | w4 | infra | Cloud/backend | AF-006, AF-017, AF-018 |

## Created GitHub Issues

Repository: `https://github.com/Sheshiyer/agentfount`

| Task ID | Issue |
| --- | --- |
| AF-000 | https://github.com/Sheshiyer/agentfount/issues/1 |
| AF-001 | https://github.com/Sheshiyer/agentfount/issues/2 |
| AF-002 | https://github.com/Sheshiyer/agentfount/issues/3 |
| AF-003 | https://github.com/Sheshiyer/agentfount/issues/4 |
| AF-004 | https://github.com/Sheshiyer/agentfount/issues/5 |
| AF-005 | https://github.com/Sheshiyer/agentfount/issues/6 |
| AF-006 | https://github.com/Sheshiyer/agentfount/issues/7 |
| AF-007 | https://github.com/Sheshiyer/agentfount/issues/8 |
| AF-008 | https://github.com/Sheshiyer/agentfount/issues/9 |
| AF-009 | https://github.com/Sheshiyer/agentfount/issues/10 |
| AF-010 | https://github.com/Sheshiyer/agentfount/issues/11 |
| AF-011 | https://github.com/Sheshiyer/agentfount/issues/12 |
| AF-012 | https://github.com/Sheshiyer/agentfount/issues/13 |
| AF-013 | https://github.com/Sheshiyer/agentfount/issues/14 |
| AF-014 | https://github.com/Sheshiyer/agentfount/issues/15 |
| AF-015 | https://github.com/Sheshiyer/agentfount/issues/16 |
| AF-016 | https://github.com/Sheshiyer/agentfount/issues/17 |
| AF-017 | https://github.com/Sheshiyer/agentfount/issues/18 |
| AF-018 | https://github.com/Sheshiyer/agentfount/issues/19 |
| AF-019 | https://github.com/Sheshiyer/agentfount/issues/20 |
| AF-020 | https://github.com/Sheshiyer/agentfount/issues/22 |
| AF-021 | https://github.com/Sheshiyer/agentfount/issues/23 |
| AF-022 | https://github.com/Sheshiyer/agentfount/issues/24 |
| AF-023 | https://github.com/Sheshiyer/agentfount/issues/25 |
| AF-024 | https://github.com/Sheshiyer/agentfount/issues/26 |
| AF-025 | https://github.com/Sheshiyer/agentfount/issues/27 |
| AF-026 | https://github.com/Sheshiyer/agentfount/issues/28 |
| AF-027 | https://github.com/Sheshiyer/agentfount/issues/29 |
| AF-028 | https://github.com/Sheshiyer/agentfount/issues/30 |
| AF-029 | https://github.com/Sheshiyer/agentfount/issues/31 |
| AF-030 | https://github.com/Sheshiyer/agentfount/issues/32 |
| AF-031 | https://github.com/Sheshiyer/agentfount/issues/33 |
| AF-032 | https://github.com/Sheshiyer/agentfount/issues/34 |
| AF-033 | https://github.com/Sheshiyer/agentfount/issues/35 |
| AF-034 | https://github.com/Sheshiyer/agentfount/issues/36 |

## Shared File Lock Zones

These files should be changed by only one issue owner at a time:

- `package.json`
- `package-lock.json`
- `vite.config.ts`
- Cloudflare config files
- route entry files
- generated Worker types
- D1 migration order
- shared schema files
- CI workflow files

## Branch and Worktree Pattern

Branch:

```text
swarm/agentfount/<phase>-<wave>/<swarm>/<task-id>-<agent>
```

Worktree:

```text
.worktrees/<task-id>-<agent>
```

Example:

```text
swarm/agentfount/p2-w2/ingestion/AF-009-codex
.worktrees/AF-009-codex
```

## Issue Body Contract

Every GitHub issue should include:

- task ID
- phase / wave / swarm
- owner role and owner agent
- deliverable
- acceptance criteria
- validation evidence
- dependencies
- branch and worktree
- lock-zone notes
- allowed edit surface
- explicit out-of-scope list

## Validation Gates

Task-level evidence:

- tests or fixtures for backend and schema work
- browser screenshots or snapshots for UI work
- local Cloudflare or Worker logs for runtime work
- schema/output samples for feed delivery work
- auth/security review notes for Clerk/API-key/read-token work
- launch artifact review for business/growth work

Wave close evidence:

- all included issue acceptance criteria met
- build and test baseline green
- no unresolved contract drift
- lock-zone changes reviewed
- downstream handoff notes posted to issues

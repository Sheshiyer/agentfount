# AgentFount Phase 1 Contract Freeze

Phase 1 freezes the implementation contracts that unblock parallel Phase 2 work. These documents are the source of truth for route shape, data schema, output formats, auth boundaries, AI/provider behavior, and validation evidence until a later contract-change issue updates them.

## Scope

Phase 1 covers GitHub issues:

- `AF-001`: MVP product contracts and route inventory.
- `AF-002`: D1 schema, migrations, and repository contracts.
- `AF-003`: feed item schema and RSS/JSON/NDJSON output contracts.
- `AF-004`: Clerk auth, invite-code, API-key, and read-token contract.
- `AF-005`: AI/NVIDIA NIM provider and embedding contract.

## Frozen Documents

| Contract | File | Owning Issue |
| --- | --- | --- |
| Route and API inventory | `docs/contracts/routes-and-api.md` | `AF-001` |
| Validation baseline | `docs/contracts/validation-baseline.md` | `AF-001` |
| D1 schema and repository contract | `docs/contracts/d1-schema-and-repositories.md` | `AF-002` |
| Ordered initial migration draft | `migrations/0001_initial.sql` | `AF-002` |
| Feed item and delivery output contract | `docs/contracts/feed-output-contract.md` | `AF-003` |
| Auth and access contract | `docs/contracts/auth-access-contract.md` | `AF-004` |
| AI and embedding provider contract | `docs/contracts/ai-embedding-contract.md` | `AF-005` |
| Cloudflare Worker foundation | `docs/contracts/cloudflare-worker-foundation.md` | `AF-006` |
| Sample canonical feed item | `docs/contracts/samples/feed-item.json` | `AF-003` |
| Sample JSON Feed output | `docs/contracts/samples/json-feed.json` | `AF-003` |
| Sample NDJSON event | `docs/contracts/samples/ndjson-event.json` | `AF-003` |
| Sample webhook payload | `docs/contracts/samples/webhook-payload.json` | `AF-003` |
| Sample scaffold draft | `docs/contracts/samples/scaffold-draft.json` | `AF-005` |

## Contract Change Rule

Phase 2 tasks may refine implementation details, but changes to the following require a contract update issue before parallel work continues:

- route paths or method semantics
- public/private access rules
- D1 table names or primary keys
- queue payload shape
- canonical feed item fields
- RSS/JSON/NDJSON/webhook/MCP output fields
- provider interfaces or scaffold draft shape
- required environment variables or bindings
- Worker-first route and static asset fallback behavior

## Phase 2 Unlocks

After this contract freeze:

- `AF-006` can scaffold Cloudflare Workers and React Router around the route and binding inventory.
- `AF-007` and `AF-008` can build public/app UI from the route contract.
- `AF-009` can implement source discovery and normalization against the feed item schema.
- `AF-011` and `AF-012` can implement AI scaffolding and embeddings against the provider contract.
- `AF-013`, `AF-014`, and `AF-015` can implement delivery outputs against the output contracts.

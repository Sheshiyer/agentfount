# AgentFount

[![Status](https://img.shields.io/badge/status-public%20beta%20planning-22D3EE?style=flat-square)](#roadmap)
[![Stack](https://img.shields.io/badge/stack-React%20%2B%20Vite%20%2B%20Cloudflare-111827?style=flat-square)](#architecture-direction)
[![Auth](https://img.shields.io/badge/auth-Clerk-F59E0B?style=flat-square)](#architecture-direction)
[![Delivery](https://img.shields.io/badge/delivery-RSS%20JSON%20NDJSON%20Webhook%20MCP-10B981?style=flat-square)](#product-thesis)

AgentFount turns websites, native RSS, and semantic topics into feed contracts agents can trust.

The product is inspired by rss.app's feed-generation surface, but the moat is built for agent workflows: AI-assisted feed scaffolding, embedding-driven semantic filters, signed provenance receipts, replayable delivery, webhooks, and a minimal MCP-compatible beta surface.

## Current Prototype

This repository currently contains the first branded public landing prototype plus the Cloudflare Worker foundation for Wave 2:

- AgentFount public beta hero and topic capture
- Visitor Topic To Invite builder section
- contract topology section
- provenance receipt section
- RSS / JSON / NDJSON / webhook / MCP delivery section
- invite-gated beta CTA
- approved AgentFount brand media in `public/brand/`
- React Router SPA shell
- Cloudflare Worker smoke routes, scheduled handler, queue handler, and `FeedCoordinator` Durable Object placeholder
- Wrangler config with generated Worker binding types

## Quick Start

```bash
npm install
npm run types:worker
npm run verify:contracts
npm run dev -- --port 5173
npm run build
npm run smoke:worker
```

Local app:

```text
http://127.0.0.1:5173/
```

Worker smoke app:

```text
http://127.0.0.1:8787/healthz
http://127.0.0.1:8787/api/v1/_smoke
```

Build note: Vite currently reports an unrelated parent-vault warning from `../../../tsconfig.json` extending `astro/tsconfigs/strict`. The local TypeScript and Vite build completes successfully.

## Product Thesis

AgentFount is the source layer for agent-ready feeds.

Users define topics, sources, semantic rules, and delivery profiles. The system discovers or ingests websites and native RSS, normalizes items into a stable schema, enriches them with AI and embeddings, stores provenance receipts, and publishes stable outputs for humans and agents.

Primary outputs:

- RSS
- JSON Feed
- NDJSON replay cursor
- signed webhooks
- embeddable widgets
- MCP-compatible tools/resources for beta agent workflows

## Architecture Direction

```mermaid
flowchart LR
  A[Websites and native RSS] --> B[Source discovery and extraction]
  B --> C[Feed contract]
  C --> D[Semantic memory]
  C --> E[Receipt ledger]
  D --> F[RSS and JSON]
  D --> G[NDJSON replay]
  E --> H[Signed webhooks]
  D --> I[MCP resources]
```

Planned platform stack:

- Frontend: React Router on Cloudflare Workers
- Auth: Clerk, invite-code gated beta
- Data: Cloudflare D1
- Jobs: Cloudflare Queues
- Coordination: per-feed Durable Object
- Storage/cache: R2, KV, Cache API
- Semantic layer: Cloudflare Vectorize
- AI: NVIDIA NIM inference and custom embedding provider abstraction
- Browser fallback: Cloudflare Browser Rendering only after static extraction fails
- Current foundation: Workers Static Assets plus Worker-first routes for `/healthz`, `/__scheduled`, `/api/*`, `/webhooks/*`, and `/mcp/*`

## Roadmap

The persistent execution plan is tracked in:

- `docs/roadmap/github-issue-plan.md`
- GitHub issues in `Sheshiyer/agentfount`

Phase 1 contract freeze is tracked in:

- `docs/contracts/README.md`
- `docs/contracts/routes-and-api.md`
- `docs/contracts/d1-schema-and-repositories.md`
- `docs/contracts/feed-output-contract.md`
- `docs/contracts/auth-access-contract.md`
- `docs/contracts/ai-embedding-contract.md`
- `docs/contracts/cloudflare-worker-foundation.md`
- `docs/contracts/validation-baseline.md`
- `migrations/0001_initial.sql`

Swarm execution rules:

- one issue -> one owner -> one branch/worktree
- shared contracts freeze before parallel work
- lock-zone files are serialized
- every issue includes acceptance and validation evidence
- wave boundaries are the integration points

## Verification

Current checks run:

- `npm install`
- `npm run types:worker`
- `npm run types:worker:check`
- `npm run verify:contracts`
- `npm run build`
- `npm run smoke:worker`
- browser verification at desktop `1440x1000`
- browser verification at tablet `768x1024`
- browser verification at mobile `390x844`
- console check: 0 browser errors, 0 browser warnings

## License

Private beta work in progress. License to be decided before public source distribution.

# Validation Baseline

Owning issue: `AF-001`

Status: frozen for Phase 2 implementation.

## Minimum Commands

Current prototype:

```bash
npm install
npm run build
```

Known warning:

```text
Cannot find base config file "astro/tsconfigs/strict" [tsconfig.json]
../../../tsconfig.json
```

This warning comes from the parent vault `tsconfig.json`, not from this repo. It is acceptable until the Cloudflare/React Router foundation owns a standalone TypeScript config path.

## Contract Completeness Checks

Phase 1 is complete only when these files exist:

- `docs/contracts/README.md`
- `docs/contracts/routes-and-api.md`
- `docs/contracts/d1-schema-and-repositories.md`
- `docs/contracts/feed-output-contract.md`
- `docs/contracts/auth-access-contract.md`
- `docs/contracts/ai-embedding-contract.md`
- `docs/contracts/validation-baseline.md`
- `migrations/0001_initial.sql`
- sample JSON payloads under `docs/contracts/samples/`

## Phase 2 Validation Gates

### UI/App Tasks

Required evidence:

- browser checks at 390, 768, and 1440 widths.
- console errors and warnings reviewed.
- keyboard tab path for forms and nav.
- loading, empty, error, and success states for each built route.

### Backend/Cloudflare Tasks

Required evidence:

- `npm run build`.
- `wrangler types` once Wrangler is introduced.
- local Worker smoke check once Worker routes exist.
- D1 migration dry run or local D1 apply.
- queue payload fixture tests.

### Delivery Tasks

Required evidence:

- RSS XML validation against fixture feed.
- JSON Feed schema fixture.
- NDJSON cursor fixture.
- private feed token negative test.
- cache header and ETag smoke test.

### Auth Tasks

Required evidence:

- missing token denied.
- invalid Clerk token denied.
- wrong audience denied.
- tenant mismatch denied.
- valid tenant accepted.
- invite expired/revoked/malformed states covered.

### AI/Embedding Tasks

Required evidence:

- mocked provider tests.
- scaffold draft schema fixture.
- embedding adapter mock and metadata fixture.
- semantic include/exclude fixture.
- provider failure receipt fixture.

## Issue Completion Standard

Every issue close comment must include:

1. files changed or deliverables produced.
2. validation commands and result.
3. unresolved risks or none.
4. downstream issues unblocked.

## Wave 1 Close Criteria

Wave 1 is complete when:

- `AF-001` through `AF-005` are closed.
- contract docs are committed and pushed.
- `npm run build` still passes.
- issue comments link the commit or summarize evidence.
- no contract drift remains unresolved.

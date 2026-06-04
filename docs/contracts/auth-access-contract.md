# Auth And Access Contract

Owning issue: `AF-004`

Status: frozen for Phase 2 implementation.

## Identity Model

- MVP tenant model is individual accounts only.
- Clerk user id is the primary external identity.
- `tenants` is the product ownership boundary.
- `tenant_members` maps a Clerk user to one or more tenants, but MVP creates one tenant per user.
- Clerk org/team support is deferred.

## Access Modes

| Mode | Credential | Scope |
| --- | --- | --- |
| Public feed read | none | feeds with `visibility = public` |
| Private feed read | read token | selected feed output routes |
| Dashboard session | Clerk session | tenant-owned dashboard |
| Control API | Clerk token or API key | scoped API routes |
| MCP beta | API key or Clerk token | tool/resource scopes |
| Webhook receiver | HMAC signature | outbound delivery verification |
| Clerk webhook | Clerk webhook signature | internal user sync |

## Clerk Session Contract

Server auth helpers must verify:

- token is present for protected routes.
- token signature is valid.
- expected audience matches `CLERK_JWT_AUDIENCE`.
- authorized party/origin check passes when applicable.
- Clerk user id maps to tenant membership.

Protected route failures:

| Failure | HTTP | Error code |
| --- | --- | --- |
| Missing session | 401 | `auth_missing` |
| Invalid token | 401 | `auth_invalid` |
| Wrong audience | 401 | `auth_wrong_audience` |
| Tenant mismatch | 403 | `tenant_forbidden` |
| Beta access missing | 403 | `beta_invite_required` |

## Invite Code Contract

Invite codes are stored as hashes.

States:

- `unused`
- `redeemed`
- `expired`
- `revoked`

Redeem rules:

- Code must exist by hash.
- Code cannot be expired or revoked.
- Code cannot exceed `max_redemptions`.
- Successful redemption creates or unlocks a tenant for the Clerk user.
- Draft feed activation may happen only after invite validation.
- No billing is attached to beta redemption.

## API Key Contract

API keys are generated once and stored only as hashes.

Key prefix:

```text
af_live_
af_test_
```

MVP scopes:

- `feeds:read`
- `feeds:write`
- `items:read`
- `search:read`
- `webhooks:write`
- `mcp:read`
- `mcp:write`

API key failure states:

- missing
- malformed
- revoked
- expired
- wrong scope
- tenant mismatch

## Read Token Contract

Private feed read tokens allow read-only access to specific feed outputs.

Rules:

- Tokens are feed-scoped.
- Tokens are stored as hashes in `api_keys` with read-only scopes or a dedicated token table if implementation requires it.
- Public feeds do not require tokens.
- Private outputs reject missing or invalid token with `403 private_feed_token_required`.
- Token rotation invalidates old token immediately.

## Public/Private Feed Contract

`feeds.visibility` values:

- `public`: slug routes are public.
- `private`: slug routes require read token or scoped API key.
- `draft`: no public output routes.

Published feed slugs must be unique per tenant, with public lookup resolving by slug and visibility.

## Webhook Signature Contract

Outbound webhook delivery signs raw request body:

```text
signature = hmac_sha256(signing_secret, timestamp + "." + raw_body)
```

Receiver verifies:

- timestamp within allowed skew.
- signature matches raw body.
- event id has not been replayed.

## Clerk Webhook Contract

Clerk webhook route:

```text
POST /webhooks/clerk
```

Rules:

- Verify Clerk webhook signature before parsing event trustfully.
- Store event id in `clerk_webhook_events` for idempotency.
- Support at minimum `user.created`, `user.updated`, `user.deleted`.
- Never create beta tenant access without invite redemption unless admin override exists.

## Security Defaults

- Deny by default.
- Fail closed on missing env values.
- Hash API keys, invite codes, read tokens, and signing secrets.
- Log auth failures without storing raw secrets.
- Do not expose tenant ids in public route errors unless already authorized.
- Do not support org/team cross-tenant access in MVP.

## Validation For AF-004

- Auth modes and failure codes are explicit.
- Invite redemption rules are explicit.
- API key/read token scopes are explicit.
- Clerk webhook and outbound webhook signatures are explicit.
- No beta billing or org/team assumptions leak into the contract.

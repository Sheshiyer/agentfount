# AgentFount Webapp Screen Inventory

## Purpose
Generate a pre-coding contact sheet for all product-facing webapp screens across three responsive sizes:

- Mobile: 390px wide.
- Tablet: 768px wide.
- Desktop: 1440px wide.

## Included Screens
1. `/` - Public landing and invite CTA.
2. `/new` - Public AI Topic Feed Builder.
3. `/invite` - Invite code activation and Clerk handoff.
4. `/f/:slug` - Public human feed preview with RSS, JSON, NDJSON, and read-token states.
5. `/embed/:slug.html` - Public embeddable widget preview.
6. `/app` - Authenticated feed dashboard.
7. `/app/feeds/new` - Authenticated feed scaffold/create flow.
8. `/app/feeds/:id` - Feed overview, refresh status, preview items, and receipts.
9. `/app/feeds/:id/rules` - Keyword, domain, metadata, and semantic rules.
10. `/app/feeds/:id/delivery` - RSS/API/webhook/MCP delivery profile.
11. `/app/bundles` - Bundle builder and merged feed outputs.
12. `/app/settings/api-keys` - API keys, read tokens, MCP access, and scopes.
13. `/app/invites` - Invite-code admin view.

## Output Endpoints Represented Indirectly
These are not separate visual app screens and are represented inside `/f/:slug` or `/app/feeds/:id/delivery`:

- `/f/:slug.xml`
- `/f/:slug.json`
- `/f/:slug/events.ndjson`
- `/api/v1/*`
- Minimal MCP-compatible endpoint.
- `POST /webhooks/clerk`
- `GET /healthz`

## Design Constraints
- Use AgentFount brand direction: dark precision infrastructure, cyan/blue source streams, amber trust/provenance accent.
- Do not use generic RSS orange or consumer-reader styling.
- Do not use emoji as UI icons.
- Keep dashboard screens operational and dense enough for repeat use.
- Avoid marketing-style cards inside cards.
- Mobile must collapse to single-column workflows.
- Tablet should preserve side navigation only where it helps.
- Desktop should emphasize clear operational panels and source-to-delivery topology.

## Contact Sheet Artifact
- HTML: `docs/design/agentfount-webapp-contact-sheet.html`
- PNG export: `docs/design/agentfount-webapp-contact-sheet.png`

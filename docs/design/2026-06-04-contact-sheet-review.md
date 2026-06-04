# AgentFount Webapp Contact Sheet Review

## Artifact

- Source board: `docs/design/agentfount-webapp-contact-sheet.html`
- Exported PNG: `docs/design/agentfount-webapp-contact-sheet.png`
- PNG dimensions: 1800 x 5965

## Coverage

The contact sheet covers 13 MVP screens across three responsive sizes: mobile 390px, tablet 768px, and desktop 1440px.

- `/` Landing
- `/new` AI topic feed builder
- `/invite` Invite activation
- `/f/:slug` Public feed preview
- `/embed/:slug.html` Widget embed
- `/app` Feed dashboard
- `/app/feeds/new` Create feed
- `/app/feeds/:id` Feed overview
- `/app/feeds/:id/rules` Rules
- `/app/feeds/:id/delivery` Delivery
- `/app/bundles` Bundles
- `/app/settings/api-keys` API keys
- `/app/invites` Invite admin

## Design Notes

- Direction favors a dense, operational product surface instead of a marketing-heavy SaaS landing page.
- Visual language uses dark control surfaces, amber/cyan signal accents, receipts, delivery contracts, and source health states to reinforce the agent-data infrastructure positioning.
- Landing, public feed, and embed surfaces show enough public-product polish for beta sharing while dashboard screens stay task-focused.
- The source inventory separates human screens from machine endpoints. RSS, JSON, NDJSON, webhook, and MCP behaviors should be implemented as route/API contracts rather than separate visual pages.

## Known Gaps Before Build

- Final typography, exact spacing tokens, and interaction states still need to be encoded in the app design system.
- The contact sheet uses static representative data; implementation must wire real loading, empty, error, unauthorized, and rate-limit states.
- Small labels inside scaled-down mockups are for directional review only. The actual UI should be verified at real viewport sizes after implementation.
- The invite admin screen is included for beta operations, but access can be hard-gated to owner/admin allowlists in the first build.

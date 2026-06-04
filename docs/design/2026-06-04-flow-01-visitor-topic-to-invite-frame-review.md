# AgentFount Flow 01 Frame Review

## Flow

Flow 01: Visitor Topic To Invite

Purpose:

Design the first real responsive product flow before implementation. This is not a global contact sheet. It is a Figma-style flow board with true-size mobile, tablet, and desktop frames.

## Artifacts

- HTML source: `docs/design/flow-01-visitor-topic-to-invite-frames.html`
- PNG export: `docs/design/flow-01-visitor-topic-to-invite-frames.png`
- PNG dimensions: 3000 x 8105

## Frame Sizes

- Mobile: 390 x 844
- Tablet: 768 x 1024
- Desktop: 1440 x 1024

## States Covered

1. Empty input: visitor lands and can start with a topic/source.
2. Scaffold loading: source discovery, semantic rules, and delivery mapping are running.
3. Draft ready: proposed feed contract with sources, semantic rules, metrics, and outputs.
4. Invite required: draft is saved but activation requires invite and Clerk auth.
5. Invite invalid: inline error for expired, revoked, or malformed invite code.
6. Auth handoff: Clerk/session transition while binding the draft to the account.
7. Feed created: authenticated feed created and first refresh queued.

## Components Exercised

- Public topbar
- AgentFount mark/wordmark
- Hero copy block
- AI topic builder
- Topic textarea
- Cadence selector
- Purpose selector
- Scaffold progress timeline
- Source candidate rows
- Semantic rule chips
- Draft contract slab
- Delivery endpoint rows
- Invite activation form
- Inline invite error
- Clerk/auth handoff state
- Feed-created success state
- Refresh queue timeline
- Contract endpoint summary
- Provenance receipt pending state

## Integration Touchpoints Represented

- Public builder route: `/` and `/new`
- Invite activation: `/invite`
- Clerk handoff: `/sso-callback`
- Authenticated feed destination: `/app/feeds/gpu-infra`
- Scaffold API boundary
- Invite-code validation
- Clerk session binding
- Queue-backed first refresh
- Future RSS/JSON/NDJSON/webhook/MCP endpoints

## Verification

- Rendered locally at `http://127.0.0.1:8767/flow-01-visitor-topic-to-invite-frames.html`.
- Fresh browser console after load: 0 errors, 0 warnings.
- Full-page PNG exported with Playwright CLI.
- Visual inspection confirmed all seven states render across mobile, tablet, and desktop.
- Temporary preview server was stopped after export.

## Implementation Notes

- Flow 1 should be the first frontend implementation target after scaffolding because it covers public entry, scaffold draft, invite validation, Clerk handoff, and first authenticated destination.
- Keep the generated brand/media assets as art direction only; this flow board is the first UI-specific design reference.
- Build the mobile version as a real single-column workflow, not a shrunken desktop layout.
- Preserve the approval boundary: no external refresh job should run until the user activates the draft.
- Do not connect billing in this flow; beta is invite-only and no billing.

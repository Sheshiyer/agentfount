# AgentFount Image-First Screen Pass

## Reason

The first contact sheet covered the product surface, but its finish did not fully match the moodboard and brand assets. This pass starts with a small set of high-fidelity screen images, then translates the stronger visual language back into deterministic HTML.

## Skills Applied

- `gpt-image-2`: generate finished screen images using the approved brand/moodboard assets as references.
- `taste-skill`: enforce premium product UI constraints: no generic AI-purple/glow treatment, no emoji, strong hierarchy, full UI states, and intentional interaction surfaces.
- `ideate`: select a smaller representative screen set and evolve the concept before scaling it to all pages.
- `swiss-design`: anchor the new direction in a rigorous grid, restrained palette, grotesque typography, opacity hierarchy, and generous but functional whitespace.

## Image-Only Screens

Generate four representative images before rebuilding the full contact sheet:

1. Landing/product entry: `/`
2. AI topic feed builder: `/new`
3. Feed operations cockpit: `/app/feeds/:id`
4. Delivery/API/MCP configuration: `/app/feeds/:id/delivery`

These four screens cover the main visual grammar: public trust surface, creation flow, operational dashboard, and agent delivery contract.

## Art Direction

Working title: Swiss source-grid infrastructure.

- Dark stone/ink base with one primary cyan signal accent.
- Amber is allowed only as a quiet receipt/provenance state, not a competing brand color.
- IBM Plex Sans/Hanken-style grotesque typography with mono numerals and route labels.
- Strong 12-column grid, asymmetric desktop composition, strict single-column mobile translation.
- Components should feel like instrument panels, receipts, source ledgers, and delivery contracts rather than cards pasted onto a dark background.
- Use real product-specific surfaces: source URLs, RSS/JSON/NDJSON endpoints, semantic filters, MCP tools, webhook signing, extraction receipts, freshness runs, and read tokens.
- Preserve enough negative space and typographic polish for a beta product that can be shown publicly.

## Prompt Guardrails

- No emoji.
- No purple/blue AI-gradient aesthetic.
- No generic RSS orange.
- No robot faces or consumer news-reader visuals.
- No vague placeholder copy.
- Avoid tiny unreadable decorative text; prioritize legible key labels and route names.
- Do not copy the first contact sheet style; use it only as coverage context.

## Translation Rules For HTML

After image generation, extract:

- Layout grid proportions.
- Surface hierarchy and border language.
- Typography scale.
- Accent usage and state colors.
- Navigation density.
- Button/input treatment.
- Feed item and receipt patterns.

Then rebuild the HTML contact sheet from these rules rather than from the previous low-fidelity components.

## Generated Outputs

Successful image-only screen pass:

- `/Users/sheshnarayaniyer/Downloads/AgentFount/screen-pass-2026-06-04/agentfount-screen-01-landing.png`
- `/Users/sheshnarayaniyer/Downloads/AgentFount/screen-pass-2026-06-04/agentfount-screen-02-builder.png`
- `/Users/sheshnarayaniyer/Downloads/AgentFount/screen-pass-2026-06-04/agentfount-screen-03-feed-ops.png`
- `/Users/sheshnarayaniyer/Downloads/AgentFount/screen-pass-2026-06-04/agentfount-screen-04-delivery.png`

Rejected output:

- `/Users/sheshnarayaniyer/Downloads/AgentFount/screen-pass-2026-06-04/rejected/agentfount-screen-04-delivery-rejected-astrolens.png`

HTML translation:

- `docs/design/agentfount-image-first-contact-sheet.html`
- `docs/design/agentfount-image-first-contact-sheet.png`

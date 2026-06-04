## Lessons

### 2026-06-04 - Product framing
- Do not frame this as a private/internal tool or a basic rss.app clone. The intended product is a public beta SaaS with Cloudflare + Clerk, differentiated by AI-assisted feed scaffolding, embedding-driven topic intelligence, and agent-consumable RSS/API/data delivery.
- When planning features, compare against rss.app's visible feed/widget/filter/bundle/API surface, then add the moat: semantic rules, provenance, delivery profiles, evaluation, and MCP-style workflow tools for agents.

### 2026-06-04 - Design continuity
- Do not scale from moodboard to HTML contact sheet too early when the product finish matters. First generate a few high-fidelity image-only screens, extract the strongest layout/material/typographic rules, and then translate those rules into deterministic HTML.
- Contact sheets must match the approved moodboard's finesse, not only its colors and product vocabulary.
- When using generated images as references, keep references brand-pure. Mixed or ambiguous references can drift into unrelated Thoughtseed brands; quarantine drifted outputs and regenerate with narrowed product-screen references before translating to HTML.
- If the user says to ignore a contact sheet, do not continue polishing or translating it. Switch the source of truth back to approved brand/media images, then defer screen-size-specific UI until the actual flow pass.
- When the user attaches a recreation prompt during an active brand/product build, treat it as an implementation/style reference only. If it conflicts with the established product name, visual system, or flow docs, adapt it to the product instead of recreating the unrelated brand literally.

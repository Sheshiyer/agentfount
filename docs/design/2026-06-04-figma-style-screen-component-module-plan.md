# AgentFount Figma Style Sheet, Screen, Component, Integration, And Module Plan

## Purpose

This document is the pre-build design and implementation planning sheet for AgentFount. It is written in a Figma-ready structure: pages, sections, variables, component sets, screen frames, integration surfaces, and engineering modules.

Contact sheets v1/v2 are not visual direction. They are route-coverage history only. The active visual source is the 6-image brand/media pass:

- `/Users/sheshnarayaniyer/Downloads/AgentFount/brand-media-pass-2026-06-04/agentfount-media-01-brand-system.png`
- `/Users/sheshnarayaniyer/Downloads/AgentFount/brand-media-pass-2026-06-04/agentfount-media-02-hero-atmosphere.png`
- `/Users/sheshnarayaniyer/Downloads/AgentFount/brand-media-pass-2026-06-04/agentfount-media-03-contract-topology.png`
- `/Users/sheshnarayaniyer/Downloads/AgentFount/brand-media-pass-2026-06-04/agentfount-media-04-receipt-ledger.png`
- `/Users/sheshnarayaniyer/Downloads/AgentFount/brand-media-pass-2026-06-04/agentfount-media-05-agent-delivery-loop.png`
- `/Users/sheshnarayaniyer/Downloads/AgentFount/brand-media-pass-2026-06-04/agentfount-media-06-social-launch.png`

## Figma File Structure

### Page 00 - Cover And Brand Thesis

Frames:

- `00.01 Cover / AgentFount`
- `00.02 Product Thesis`
- `00.03 Visual Direction`
- `00.04 Active Media References`
- `00.05 Do Not Use`

Content:

- Product name: `AgentFount`
- Domain: `agentfount.space`
- Category: agent-ready RSS and data feeds
- One-line promise: `Turn sources into feed contracts agents can trust.`
- Brand thesis: source streams become signed delivery contracts with semantic memory, replay, and provenance.
- Do not use contact sheets as visual direction.

### Page 01 - Foundations

Frames:

- `01.01 Color Variables`
- `01.02 Typography Styles`
- `01.03 Layout Grids`
- `01.04 Spacing And Radius`
- `01.05 Effects And Materials`
- `01.06 Icon And Glyph System`
- `01.07 Motion Principles`
- `01.08 Accessibility Rules`

### Page 02 - Brand Media And Art Direction

Frames:

- `02.01 Brand System Board`
- `02.02 Hero Atmosphere`
- `02.03 Contract Topology`
- `02.04 Receipt Ledger`
- `02.05 Agent Delivery Loop`
- `02.06 Social Launch`
- `02.07 Extraction Notes`

Use this page to annotate the 6 generated images with specific reusable rules:

- mark proportions
- cyan route treatment
- amber receipt treatment
- glass contract material
- mono micro-labels
- source-grid texture
- endpoint glyph language

### Page 03 - Components

Frames:

- `03.01 Foundations`
- `03.02 Navigation And Shell`
- `03.03 Forms And Controls`
- `03.04 Feed Contract Components`
- `03.05 Source Components`
- `03.06 Receipt And Provenance Components`
- `03.07 Delivery And Endpoint Components`
- `03.08 Semantic Memory Components`
- `03.09 Empty Loading Error States`
- `03.10 Marketing Components`

### Page 04 - Patterns

Frames:

- `04.01 Source To Contract Topology`
- `04.02 Feed Builder Pattern`
- `04.03 Feed Operations Pattern`
- `04.04 Rules And Semantic Filter Pattern`
- `04.05 Delivery Contract Pattern`
- `04.06 Public Feed Pattern`
- `04.07 Widget Embed Pattern`
- `04.08 Invite Gate Pattern`
- `04.09 Admin Operations Pattern`

### Page 05 - Screens: Public And Auth

Frames:

- `05.01 Public Landing`
- `05.02 Public Builder`
- `05.03 Invite Activation`
- `05.04 Sign In / Clerk Redirect`
- `05.05 Public Feed Preview`
- `05.06 Embed Preview`
- `05.07 RSS App Alternative Page`

### Page 06 - Screens: App

Frames:

- `06.01 Feed Dashboard`
- `06.02 Create Feed`
- `06.03 Feed Overview`
- `06.04 Feed Items`
- `06.05 Feed Sources`
- `06.06 Rules`
- `06.07 Delivery`
- `06.08 Webhooks`
- `06.09 MCP Access`
- `06.10 Bundles`
- `06.11 API Keys`
- `06.12 Invites Admin`
- `06.13 Settings`

### Page 07 - Flows

Frames:

- `07.01 Visitor Topic To Invite`
- `07.02 URL To Agent Feed`
- `07.03 Semantic Topic Feed`
- `07.04 Delivery To Agent`
- `07.05 Webhook Setup And Test`
- `07.06 MCP Query Items`
- `07.07 Public Widget Publish`
- `07.08 Source Extraction Failure`
- `07.09 Private Feed Read Token`

### Page 08 - Integrations

Frames:

- `08.01 Clerk Auth`
- `08.02 Cloudflare Runtime`
- `08.03 D1 Data Model`
- `08.04 Queue And Durable Object Jobs`
- `08.05 R2/KV Delivery Cache`
- `08.06 Vectorize And NVIDIA NIM`
- `08.07 Browser Rendering Fallback`
- `08.08 Webhook Delivery`
- `08.09 MCP Beta`
- `08.10 Native RSS And Website Extraction`

### Page 09 - Engineering Handoff

Frames:

- `09.01 Route Inventory`
- `09.02 Component To Code Map`
- `09.03 Module Boundaries`
- `09.04 Test Matrix`
- `09.05 Beta Limits`
- `09.06 Implementation Order`

## Figma Variables

### Color Primitives

| Variable | Hex | Use |
| --- | --- | --- |
| `color/ink/950` | `#050812` | page background, deepest areas |
| `color/ink/900` | `#080B12` | app background |
| `color/ink/850` | `#0B111C` | elevated background |
| `color/ink/800` | `#111827` | panel surface |
| `color/ink/700` | `#172033` | stronger panel surface |
| `color/white/950` | `#F8FAFC` | primary text |
| `color/slate/500` | `#64748B` | muted text |
| `color/slate/400` | `#94A3B8` | secondary text |
| `color/cyan/500` | `#22D3EE` | primary signal accent |
| `color/blue/500` | `#3B82F6` | vector depth only |
| `color/amber/500` | `#F59E0B` | signed/provenance states only |
| `color/green/500` | `#10B981` | healthy/success |
| `color/rose/600` | `#E11D48` | errors/destructive |

### Semantic Color Variables

| Variable | Value | Notes |
| --- | --- | --- |
| `surface/page` | `color/ink/950` | default dark page |
| `surface/app` | `color/ink/900` | authenticated app shell |
| `surface/panel` | `color/ink/800` | panels and ledgers |
| `surface/panel-raised` | `color/ink/700` | modals, selected surfaces |
| `surface/glass-contract` | `rgba(17, 24, 39, 0.72)` | contract slabs and media overlays |
| `border/subtle` | `rgba(148, 163, 184, 0.16)` | default separators |
| `border/strong` | `rgba(148, 163, 184, 0.28)` | active panels |
| `border/signal` | `rgba(34, 211, 238, 0.45)` | selected signal surfaces |
| `text/primary` | `color/white/950` | main labels |
| `text/secondary` | `rgba(248, 250, 252, 0.70)` | body and descriptions |
| `text/tertiary` | `rgba(248, 250, 252, 0.44)` | metadata |
| `text/disabled` | `rgba(248, 250, 252, 0.24)` | disabled |
| `state/signal` | `color/cyan/500` | routes, active tabs, focus |
| `state/provenance` | `color/amber/500` | signature, receipt, verified stamp |
| `state/healthy` | `color/green/500` | healthy source/feed |
| `state/error` | `color/rose/600` | failure, danger |

Rules:

- Cyan is the only brand accent.
- Amber is not a CTA color. It is for signed/provenance/review states.
- No generic RSS orange.
- No AI purple/blue gradients.
- No pure black.

### Typography Styles

Use IBM Plex Sans or a close grotesque in Figma. For code, prefer `Geist` plus `IBM Plex Mono` or `JetBrains Mono` after dependency check.

| Figma Text Style | Font | Size / Line | Weight | Use |
| --- | --- | --- | --- | --- |
| `display/hero` | IBM Plex Sans | 72 / 76 | 400 | public hero |
| `display/page` | IBM Plex Sans | 48 / 54 | 400 | app page title |
| `heading/h1` | IBM Plex Sans | 36 / 42 | 500 | major screen title |
| `heading/h2` | IBM Plex Sans | 28 / 34 | 500 | section title |
| `heading/h3` | IBM Plex Sans | 20 / 28 | 500 | panel title |
| `body/lg` | IBM Plex Sans | 18 / 30 | 400 | public body |
| `body/md` | IBM Plex Sans | 15 / 24 | 400 | app body |
| `body/sm` | IBM Plex Sans | 13 / 20 | 400 | compact descriptions |
| `label/md` | IBM Plex Mono | 12 / 16 | 500 | uppercase labels |
| `label/sm` | IBM Plex Mono | 10 / 14 | 500 | route labels, table heads |
| `mono/md` | IBM Plex Mono | 13 / 20 | 400 | endpoints, hashes, tokens |
| `mono/metric` | IBM Plex Mono | 24 / 28 | 500 | metrics |

Typography rules:

- Dashboard headings use sans only, never serif.
- Numbers, routes, hashes, timestamps, and endpoint paths use mono.
- Labels use uppercase mono with letter spacing.
- Avoid fake marketing filler. Copy should describe real contracts, receipts, sources, and delivery outputs.

### Layout Grids

| Grid | Columns | Margin | Gutter | Use |
| --- | --- | --- | --- | --- |
| `grid/desktop-public` | 12 | 64 | 24 | marketing and public pages |
| `grid/desktop-app` | 12 | 32 | 16 | authenticated app |
| `grid/tablet` | 8 | 32 | 16 | tablet |
| `grid/mobile` | 4 | 20 | 12 | mobile |
| `grid/component` | 4 | 0 | 8 | component internals |

Frame widths for later flow-specific screens:

- `mobile`: 390 x 844
- `tablet`: 768 x 1024
- `desktop`: 1440 x 1024
- `wide`: 1728 x 1117

Do not generate every route at every size until the flow is selected.

### Spacing

Use an 8px base scale.

| Variable | Value |
| --- | --- |
| `space/1` | 4 |
| `space/2` | 8 |
| `space/3` | 12 |
| `space/4` | 16 |
| `space/5` | 20 |
| `space/6` | 24 |
| `space/8` | 32 |
| `space/10` | 40 |
| `space/12` | 48 |
| `space/16` | 64 |
| `space/24` | 96 |

### Radius

| Variable | Value | Use |
| --- | --- | --- |
| `radius/xs` | 4 | chips, tiny pills |
| `radius/sm` | 6 | table controls |
| `radius/md` | 8 | buttons, inputs |
| `radius/lg` | 12 | panels |
| `radius/xl` | 16 | major surfaces |
| `radius/contract` | 18 | glass contract slabs |

Avoid oversized pill/card radii except where the brand mark or signal routes require it.

### Effects And Materials

| Style | Value | Use |
| --- | --- | --- |
| `effect/inner-edge` | `inset 0 1px 0 rgba(248,250,252,0.08)` | glass contract edge |
| `effect/panel-shadow` | `0 20px 70px rgba(0,0,0,0.32)` | elevated panels |
| `effect/signal-soft` | `0 0 32px rgba(34,211,238,0.18)` | cyan route focus |
| `effect/provenance-soft` | `0 0 26px rgba(245,158,11,0.16)` | verified stamp |
| `texture/source-grid` | cyan grid/dot pattern | background depth |
| `material/etched-glass` | dark translucent panel with inner border | contract slabs |
| `material/receipt-strip` | amber-bordered proof block | signed delivery |

### Motion Styles

Motion should clarify state, not decorate.

| Motion Token | Timing | Use |
| --- | --- | --- |
| `motion/fast` | 120ms ease-out | hover, focus |
| `motion/base` | 220ms cubic-bezier(0.16,1,0.3,1) | panel enter, tab switch |
| `motion/slow` | 420ms cubic-bezier(0.16,1,0.3,1) | topology reveal |
| `motion/pulse` | 1800ms loop | live source dots only |
| `motion/route-flow` | 2400ms loop | source route shimmer |

Animation implementation rules:

- Animate transform and opacity, not layout properties.
- Keep infinite motion isolated in small client components.
- Respect `prefers-reduced-motion`.

## Product Nouns

These are the design primitives behind the product:

- `Source`: website URL or native RSS feed.
- `Topic`: semantic monitoring intent.
- `Feed Contract`: normalized, signed feed configuration and output schema.
- `Item`: normalized update from a source.
- `Receipt`: provenance record for extraction, transform, signature, and delivery.
- `Semantic Memory`: embeddings and relevance signals.
- `Delivery Profile`: RSS, JSON, NDJSON, webhook, widget, and MCP outputs.
- `Bundle`: merged output from multiple feeds.
- `Read Token`: private feed access token.
- `API Key`: scoped agent/user key.
- `Refresh Run`: ingestion job with stages and logs.
- `Webhook Delivery`: signed outbound event.
- `MCP Resource`: agent-facing resource surface.

## Component Families

Use Figma names in this format:

`AF / Family / Component / Variant`

### 1. Foundations

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Brand / Mark` | default, mono, small, stamp | source-to-agent mark |
| `AF / Brand / Wordmark` | horizontal, stacked | no decorative variants yet |
| `AF / Icon / Endpoint` | rss, json, ndjson, webhook, mcp, api, widget | white line glyphs |
| `AF / Icon / State` | healthy, warning, error, signed, private, public | no emoji |
| `AF / Chip / Status` | live, draft, private, public, signed, healthy, error | state color variants |
| `AF / Divider / Signal` | horizontal, vertical, route | cyan route separator |

### 2. App Shell

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Shell / Public Topbar` | default, scrolled, mobile | brand, docs, beta CTA |
| `AF / Shell / App Rail` | expanded, compact, mobile | dashboard nav |
| `AF / Shell / Route Bar` | healthy, draft, error | route path, version, endpoint |
| `AF / Shell / Page Header` | public, app, dense | title, subtitle, actions |
| `AF / Shell / Inspector Panel` | open, closed | right-side technical context |
| `AF / Shell / Mobile Tabbar` | app sections | only if flow needs it |

### 3. Forms And Controls

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Button / Primary` | default, hover, active, loading, disabled | cyan fill |
| `AF / Button / Secondary` | default, hover, disabled | dark surface |
| `AF / Button / Ghost` | default, danger, copy | icon-supported |
| `AF / Input / Text` | default, focus, error, disabled | label above |
| `AF / Input / Textarea` | default, focus, error | topic/source input |
| `AF / Input / URL List` | empty, filled, error | source URLs |
| `AF / Select / Cadence` | default, open, disabled | refresh cadence |
| `AF / Segmented / Source Mode` | topic, urls, rss | builder mode |
| `AF / Toggle / Output` | on, off, locked | output route switches |
| `AF / Token Field / Read Token` | hidden, visible, copied, rotating | private feed reads |
| `AF / Copy Control` | idle, copied, error | endpoints/tokens |

### 4. Feed Contract Components

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Contract / Slab` | draft, live, signed, error | central product object |
| `AF / Contract / Topology` | compact, full, media | source to output routes |
| `AF / Contract / Summary` | public, app, inspector | name, version, schema |
| `AF / Contract / Schema Row` | field, enum, object, array | schema preview |
| `AF / Contract / Quality Bar` | freshness, duplicate, relevance, extraction | evaluation metrics |
| `AF / Contract / Approval Boundary` | required, approved, blocked | no jobs until approved |

### 5. Source Components

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Source / Candidate Row` | proposed, approved, rejected, warning | scaffold output |
| `AF / Source / Health Row` | live, stale, failing, blocked | feed ops |
| `AF / Source / URL Pill` | website, native-rss, fallback-browser | source type |
| `AF / Source / Extraction Method` | rss, static-html, browser-rendered | fallback state |
| `AF / Source / Discovery Trace` | found, no-rss, duplicate | source discovery |
| `AF / Source / Blocked Domain` | blocked, allowed | rules |

### 6. Items And Feed Preview

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Item / Preview Row` | default, pinned, hidden, duplicate, error | item list |
| `AF / Item / Detail` | summary, receipt, raw-source | inspector |
| `AF / Item / Relevance Meter` | low, medium, high | semantic score |
| `AF / Item / Tag` | entity, source, topic, warning | item tags |
| `AF / Item / Empty Feed` | first-run, no-match, source-error | empty states |
| `AF / Item / Skeleton` | list, detail, receipt | loading |

### 7. Rules And Semantic Memory

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Rules / Rule Chip` | include, exclude, semantic, keyword, domain | filters |
| `AF / Rules / Rule Builder` | keyword, semantic, domain, metadata | forms |
| `AF / Rules / Match Explanation` | positive, excluded, uncertain | why matched |
| `AF / Semantic / Memory Core` | indexed, indexing, disabled, error | embedding status |
| `AF / Semantic / Namespace Bar` | single, grouped | vector namespace coverage |
| `AF / Semantic / Query Preview` | empty, results, no-match | semantic search |

### 8. Receipts And Provenance

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Receipt / Ledger Row` | signed, pending, failed, replayable | core trust object |
| `AF / Receipt / Stamp` | verified, unsigned, invalid | amber only |
| `AF / Receipt / Detail Card` | extraction, transform, delivery | proof details |
| `AF / Receipt / Replay Cursor` | available, expired, private | NDJSON/replay |
| `AF / Receipt / Signature Fragment` | hidden, visible, copied | hash/signature |
| `AF / Receipt / Source Chain` | simple, multi-hop | provenance trail |

### 9. Delivery Components

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Delivery / Endpoint Row` | rss, json, ndjson, webhook, mcp, widget | route and access |
| `AF / Delivery / Profile Tabs` | public, private, webhook, mcp, widget | delivery screen |
| `AF / Delivery / Webhook Config` | empty, saved, testing, failed | signed webhooks |
| `AF / Delivery / Webhook Event Row` | delivered, retrying, failed | history |
| `AF / Delivery / MCP Tool Row` | available, disabled, beta | tool list |
| `AF / Delivery / MCP Resource Row` | feed, item, topic, source | resource list |
| `AF / Delivery / Widget Preview` | list, ticker, wall, compact | public embed |

### 10. Data And Admin Components

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Table / Base` | compact, standard, empty | app data tables |
| `AF / Table / Cell Status` | healthy, warning, error | rows |
| `AF / Metric / Tile` | default, trend-up, trend-down, warning | app dashboard |
| `AF / Timeline / Refresh Run` | running, complete, failed | job stages |
| `AF / Invite / Code Row` | unused, accepted, expired, revoked | beta admin |
| `AF / API Key / Row` | active, expired, revoked | settings |
| `AF / Usage / Limit Meter` | normal, near-limit, blocked | beta limits |

### 11. Marketing Components

| Component | Variants | Notes |
| --- | --- | --- |
| `AF / Marketing / Hero` | media-left, media-right, full-bleed | use generated media |
| `AF / Marketing / Feature Band` | topology, receipt, delivery, memory | no generic cards |
| `AF / Marketing / Comparison Row` | rss-app, generic-rss, custom-scraper | later alternatives page |
| `AF / Marketing / CTA Band` | invite, builder, docs | beta conversion |
| `AF / Marketing / Media Frame` | hero, topology, receipt, social | image assets |

## Screen Inventory

### Public Screens

| Screen | Route | Purpose | Primary Components | Integrations |
| --- | --- | --- | --- | --- |
| Landing | `/` | Explain promise and start topic/feed builder | Public Topbar, Marketing Hero, Contract Topology, CTA Band | Clerk link, scaffold endpoint |
| Public Builder | `/new` | Enter topic/URLs before invite/sign-in | Source Mode, URL List, Topic Input, Draft Contract, Source Candidates | scaffold API, Clerk handoff |
| Invite Activation | `/invite` | Redeem invite and create account/session | Invite Code Form, Clerk Continue, Beta Limits | Clerk, invite_codes |
| Sign In / Callback | `/sign-in`, `/sso-callback` | Clerk auth transition | Auth Shell, Loading/Error State | Clerk |
| Public Feed Preview | `/f/:slug` | Human-readable feed preview with endpoint access | Item Preview Row, Endpoint Row, Receipt Row | feed delivery worker, read token |
| RSS XML | `/f/:slug/rss.xml` | RSS output | machine output, no UI | feed worker, R2/KV |
| JSON Feed | `/f/:slug/feed.json` | JSON feed output | machine output, no UI | feed worker, R2/KV |
| NDJSON Replay | `/f/:slug/events.ndjson` | replay/event stream | machine output, no UI | feed worker, read token |
| Widget Iframe | `/embed/:slug.html` | iframe embed preview | Widget Preview, public styling | feed worker, R2/KV |
| Widget Script | `/embed/:slug.js` | script embed | machine output, no UI | feed worker |
| Alternatives Page | `/alternatives/rss-app` | Later acquisition/comparison page | Comparison Row, CTA Band | none initially |

### Authenticated App Screens

| Screen | Route | Purpose | Primary Components | Integrations |
| --- | --- | --- | --- | --- |
| App Dashboard | `/app` | Feed overview and operational health | App Rail, Metric Tiles, Feed Rows, Usage Meter | Clerk, D1, usage events |
| Create Feed | `/app/feeds/new` | Authenticated scaffold flow | Builder Pattern, Approval Boundary, Source Candidates | scaffold API, queues |
| Feed Overview | `/app/feeds/:id` | Main feed operations cockpit | Refresh Timeline, Source Health, Item Preview, Receipts | D1, Queues, DO, R2 |
| Feed Items | `/app/feeds/:id/items` | Browse and inspect items | Item Table, Search, Item Detail, Receipt Detail | D1, Vectorize |
| Feed Sources | `/app/feeds/:id/sources` | Manage source URLs and health | Source Health Row, Extraction Method, Browser Fallback | feed engine, Browser Rendering |
| Rules | `/app/feeds/:id/rules` | Keyword/domain/semantic filtering | Rule Builder, Rule Chips, Match Explanation | rules engine, Vectorize |
| Delivery | `/app/feeds/:id/delivery` | Configure outputs | Endpoint Row, Profile Tabs, Read Token, MCP Rows | feed worker, API keys, webhooks |
| Webhooks | `/app/feeds/:id/webhooks` | Configure/test signed webhooks | Webhook Config, Event Row, Receipt Detail | webhooks worker, queues |
| MCP Access | `/app/feeds/:id/mcp` | Agent-facing beta tools/resources | MCP Tool Row, Resource Row, API Key Row | MCP endpoint, API keys |
| Bundles | `/app/bundles` | Merge feeds into bundle outputs | Bundle Builder, Endpoint Row, Feed Picker | D1, feed worker |
| API Keys | `/app/settings/api-keys` | Scoped API/MCP access | API Key Row, Scope Chips, Token Field | D1, auth helpers |
| Invites Admin | `/app/invites` | Issue/revoke beta invites | Invite Code Row, Issue Invite Form, Usage Metrics | invite_codes |
| Settings | `/app/settings` | Account and beta limits | Usage Meter, Account Settings | Clerk, D1 |

### System And Error Screens

| Screen | Route / State | Purpose | Components |
| --- | --- | --- | --- |
| Unauthorized | 401/403 | Not signed in or wrong tenant | Error State, Clerk Button |
| Not Found | 404 | Unknown feed/route | Error State, CTA |
| Private Feed Token Required | read-token missing | Private output access | Token Form, Error State |
| Rate Limited | 429 | Beta usage limit hit | Usage Meter, Error State |
| Feed Empty | no items | New feed or no matches | Empty Feed, Source Candidate CTA |
| Source Failure | extraction failed | Explain extraction fallback | Source Health Row, Browser Fallback CTA |
| Queue Running | refresh in progress | Show current job stages | Refresh Timeline, Skeletons |

## Integration Map

| Integration | User Surface | Design Components | Backend Modules | Notes |
| --- | --- | --- | --- | --- |
| Clerk Auth | invite, sign-in, app shell | Auth Shell, Invite Form, User Menu | `src/lib/auth`, `workers/webhooks.ts` | verify audience and authorized party |
| Invite Codes | `/invite`, `/app/invites` | Invite Code Row, Issue Invite Form | D1 `invite_codes`, auth checks | no billing in beta |
| Cloudflare Workers | all app/API/feed routes | route/status bars | `workers/app.ts`, `workers/api.ts`, `workers/feed.ts` | React Router on Workers |
| D1 | app control plane | tables, metrics, source rows | `src/lib/db`, migrations | source of truth |
| Queues | refresh/enrich/delivery | timelines, job state | `src/lib/jobs`, `workers/ingest.ts` | background boundary |
| Durable Objects | per-feed coordination | refresh lock state | `FeedCoordinator` | one per feed, not global |
| R2 | snapshots/receipts/assets | receipt detail, feed outputs | `src/lib/delivery` | rendered RSS/JSON/cache snapshots |
| KV/Cache API | hot public outputs | endpoint status | `workers/feed.ts` | stale-while-rebuild |
| Vectorize | semantic memory | Semantic Memory Core, Match Explanation | `src/lib/enrichment`, `src/lib/rules` | beta flag |
| NVIDIA NIM | scaffolding, summaries, embeddings | AI scaffold state, semantic bars | provider abstraction | model chosen after polling/eval |
| Browser Rendering | static extraction fallback | Extraction Method, Source Failure | `feed-engine/extraction` | fallback only |
| Webhooks | delivery profile | Webhook Config, Event Row, Receipt | `workers/webhooks.ts`, queues | signed payloads |
| MCP Beta | delivery/MCP pages | MCP Tool Row, MCP Resource Row | MCP endpoint, API keys | hard MVP requirement |
| Native RSS | source detection | URL Pill, Source Candidate Row | `feed-engine/discovery` | MVP source type |
| Website Static HTML | source extraction | Extraction Method, Receipt Detail | `feed-engine/extraction` | first extraction pass |
| Analytics | beta product learning | invisible event map | `src/lib/analytics` | signup, scaffold, feed_created, refresh_succeeded |

## Engineering Module Boundaries

### App Routes

Proposed React Router route organization:

```text
app/
  routes/
    _public._index.tsx
    _public.new.tsx
    _public.invite.tsx
    _public.f.$slug.tsx
    _public.embed.$slug.tsx
    _app._layout.tsx
    _app._index.tsx
    _app.feeds.new.tsx
    _app.feeds.$id._index.tsx
    _app.feeds.$id.items.tsx
    _app.feeds.$id.sources.tsx
    _app.feeds.$id.rules.tsx
    _app.feeds.$id.delivery.tsx
    _app.feeds.$id.webhooks.tsx
    _app.feeds.$id.mcp.tsx
    _app.bundles.tsx
    _app.settings.api-keys.tsx
    _app.invites.tsx
```

### Component Modules

```text
src/components/
  brand/
    AgentFountMark.tsx
    EndpointGlyph.tsx
    BrandMediaFrame.tsx
  shell/
    PublicTopbar.tsx
    AppRail.tsx
    RouteBar.tsx
    PageHeader.tsx
    InspectorPanel.tsx
  ui/
    Button.tsx
    Input.tsx
    Select.tsx
    SegmentedControl.tsx
    Toggle.tsx
    CopyControl.tsx
    StatusChip.tsx
    EmptyState.tsx
    ErrorState.tsx
    Skeleton.tsx
  feed-contract/
    ContractSlab.tsx
    ContractTopology.tsx
    ContractSummary.tsx
    ContractQualityBars.tsx
    ApprovalBoundary.tsx
  sources/
    SourceCandidateRow.tsx
    SourceHealthRow.tsx
    ExtractionMethodBadge.tsx
    DiscoveryTrace.tsx
  items/
    ItemPreviewRow.tsx
    ItemDetail.tsx
    RelevanceMeter.tsx
  rules/
    RuleChip.tsx
    RuleBuilder.tsx
    MatchExplanation.tsx
    SemanticMemoryCore.tsx
  receipts/
    ReceiptLedgerRow.tsx
    ReceiptStamp.tsx
    ReceiptDetail.tsx
    ReplayCursor.tsx
  delivery/
    EndpointRow.tsx
    DeliveryProfileTabs.tsx
    WebhookConfig.tsx
    WebhookEventRow.tsx
    McpToolRow.tsx
    McpResourceRow.tsx
    WidgetPreview.tsx
  admin/
    ApiKeyRow.tsx
    InviteCodeRow.tsx
    UsageLimitMeter.tsx
```

### Runtime Modules

```text
src/lib/
  auth/
    clerk.server.ts
    api-key.server.ts
    tenant-access.server.ts
  db/
    client.server.ts
    repositories/
  feed-engine/
    discover.ts
    parse-rss.ts
    extract-static.ts
    extract-browser.ts
    normalize.ts
    dedupe.ts
    render-rss.ts
    render-json-feed.ts
  scaffolder/
    prompt-to-feed-plan.ts
    source-proposals.ts
    approval-boundary.ts
  enrichment/
    providers.ts
    nvidia-nim.ts
    summaries.ts
    embeddings.ts
  rules/
    keyword.ts
    domain.ts
    metadata.ts
    semantic.ts
  delivery/
    endpoints.ts
    snapshots.ts
    ndjson-replay.ts
    widgets.ts
    signed-webhooks.ts
  jobs/
    queue-payloads.ts
    refresh-runner.ts
    delivery-runner.ts
    retry-policy.ts
  evals/
    freshness.ts
    duplicate-rate.ts
    relevance.ts
    extraction-quality.ts
  analytics/
    events.ts
```

### Workers And Durable Objects

```text
workers/
  app.ts
  api.ts
  feed.ts
  ingest.ts
  scheduler.ts
  webhooks.ts

src/durable-objects/
  feed-coordinator.ts
```

## Data Model Groups

Figma should show these as data-domain cards on Page 08 and Page 09:

- Identity: `tenants`, `memberships`, `invite_codes`
- Access: `api_keys`, `read_tokens`
- Feed config: `topics`, `feeds`, `sources`, `feed_rules`
- Items: `feed_items`, `item_embeddings`
- Delivery: `feed_snapshots`, `widgets`, `webhooks`, `webhook_deliveries`
- Jobs: `refresh_runs`, `refresh_jobs`, `job_receipts`
- Bundles: `bundles`, `bundle_feeds`
- Operations: `usage_events`, `clerk_webhook_events`

## Primary Product Flows

### Flow 1 - Visitor Topic To Invite

1. Visitor lands on `/`.
2. Visitor opens public builder.
3. Visitor enters topic or URL.
4. System returns draft feed contract.
5. Visitor is asked to activate invite.
6. Clerk creates session.
7. Feed draft becomes an authenticated feed.

Design states:

- empty input
- scaffold loading
- draft ready
- invite required
- invite invalid
- auth handoff
- feed created

### Flow 2 - URL To Agent Feed

1. User enters website or native RSS URL.
2. System discovers RSS or falls back to static extraction.
3. System proposes normalized contract.
4. User approves source and cadence.
5. Queue runs first refresh.
6. User sees RSS/JSON/NDJSON endpoints.

Design states:

- native RSS found
- static HTML extracted
- browser fallback needed
- duplicate source
- source failure
- first refresh running
- endpoint ready

### Flow 3 - Semantic Topic Feed

1. User enters topic intent.
2. AI proposes sources and semantic rules.
3. User approves/edits rules.
4. Items are embedded and indexed.
5. User sees relevance and duplicate suppression.

Design states:

- topic too broad
- source candidates ready
- semantic rules draft
- embeddings indexing
- semantic search ready
- no matching items

### Flow 4 - MCP/Webhook Agent Delivery

1. User opens delivery screen.
2. User chooses public/private profile.
3. User creates scoped API key/read token.
4. User configures signed webhook or MCP access.
5. User tests delivery.
6. Agent consumes feed resources.

Design states:

- token hidden
- copied
- rotating
- webhook test running
- webhook delivered
- webhook failed/retrying
- MCP tools available

### Flow 5 - Widget Publish

1. User chooses widget layout.
2. User previews feed widget.
3. User copies iframe/script.
4. Public embed reads cached snapshot.

Design states:

- no items
- compact widget
- list widget
- wall widget
- private feed blocked

## State Matrix

Every major component must define:

- default
- hover
- focus
- active
- loading
- empty
- error
- disabled
- unauthorized
- rate-limited where relevant

Critical state coverage:

- builder scaffold loading
- queue refresh running
- first feed empty
- source extraction failed
- browser fallback pending
- semantic index pending
- webhook retrying
- private token required
- invite invalid
- beta limit reached

## MVP Scope Boundary

In design and copy, keep these clear:

- MVP source types: websites and native RSS.
- Social sources are future brand expansion, not first build scope.
- Billing is not in beta.
- Tenant model is individual accounts only.
- MCP beta is hard MVP.
- Browser rendering is fallback only when static extraction fails.
- NVIDIA NIM/custom provider abstraction is required for inference and embeddings.

## Implementation Order

### Design Order

1. Finalize Figma foundations and media reference annotations.
2. Build component sets for buttons, inputs, chips, shell, source rows, receipt rows, endpoint rows.
3. Design Flow 1 at mobile, tablet, desktop.
4. Design Flow 2 at mobile, tablet, desktop.
5. Design Flow 4 delivery/MCP at mobile, tablet, desktop.
6. Only then complete secondary screens.

### Code Order

1. Scaffold React Router + Cloudflare + Clerk.
2. Add design tokens and core UI primitives.
3. Build public shell and invite flow.
4. Build authenticated shell and feed dashboard skeleton.
5. Build feed engine fixtures and API contracts.
6. Build scaffold flow with mocked provider.
7. Build refresh queue and feed output generation.
8. Build delivery endpoints, read tokens, webhook foundation, and MCP beta surface.
9. Add semantic indexing and rules behind provider abstraction.
10. Verify flows with browser tests at mobile, tablet, desktop.

## Design QA Gates

- No emoji in UI.
- No generic RSS orange.
- No AI purple/blue gradient identity.
- No robot or generic AI face motifs.
- No contact-sheet visual direction unless explicitly revived.
- Every flow has mobile, tablet, and desktop frames before build.
- Every form has labels above fields, helper/error text, loading, disabled, and error states.
- Every agent-facing output shows route, access level, copy action, and provenance/receipt state.
- Public feeds clearly distinguish public slug reads from private token reads.
- Signed/provenance states use amber consistently and sparingly.
- Social-source language is not used in MVP screens except as clearly marked future expansion.

## Open Decisions

- Final production font: IBM Plex Sans vs Geist/Satoshi for code implementation.
- Icon library after scaffold: Phosphor or Radix, based on package/dependency check.
- Exact MCP transport/auth details for public beta.
- Exact first NVIDIA NIM embedding model after live provider polling.
- Whether approved generated media should be copied into `public/brand/` now or only after first flow designs.

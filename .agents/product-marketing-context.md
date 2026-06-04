# Product Marketing Context

*Last updated: 2026-06-04*

## Product Overview
**One-liner:** Agent-ready feeds from websites, RSS sources, and semantic topics.

**What it does:** The product turns URLs, native RSS feeds, and plain-language monitoring topics into stable data feeds for agents and humans. It generates RSS, JSON, NDJSON/replay, widgets, signed webhooks, and MCP-compatible tools/resources with provenance, extraction receipts, semantic filtering, and delivery health.

**Product category:** Agent-ready RSS and data feed infrastructure.

**Product type:** Public beta SaaS.

**Business model:** Invite-code gated beta with no billing. Paid tiers are deferred until feed creation, semantic retrieval, webhook delivery, and MCP-compatible access are proven.

**Product name/domain:** AgentFount at `agentfount.space`.

## Target Audience
**Target companies:** AI builders, automation teams, research operators, and technically inclined founders that need reliable information streams.

**Decision-makers:** Founder, AI engineer, automation engineer, research lead, developer relations lead.

**Primary use case:** Create trusted, replayable topic/source feeds that agents can consume without scraping RSS XML or rebuilding ingestion logic.

**Jobs to be done:**
- Monitor a source or topic and deliver updates in a stable agent-readable contract.
- Convert websites and RSS sources into RSS, JSON, NDJSON, webhook, widget, and MCP-compatible outputs.
- Filter and retrieve feed history by semantic intent, not only keywords.

**Use cases:**
- URL-to-agent-feed.
- Semantic topic feed.
- MCP/webhook delivery for agents.
- Competitor/pricing/change monitoring.
- Research stream creation.
- Website embeds/widgets for public feeds.

## Personas
| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| Agent builder | Stable context, APIs, provenance, low integration burden | RSS/XML and website scraping are brittle and noisy | Typed feeds, replay, signed delivery, MCP-compatible workflows |
| Automation engineer | Reliability, retries, webhooks, rate limits | Feed refreshes and downstream triggers fail silently | Queued refreshes, receipts, delivery health, signed webhooks |
| Research operator | Signal quality, source traceability, semantic filtering | Keyword alerts miss context and create duplicate noise | Semantic topic feeds, provenance, dedupe, explainable matches |
| Technical founder | Fast launch and defensible product moat | Existing RSS tools feel human-dashboard-first | Prompt-built feeds with agent-native delivery |

## Problems & Pain Points
**Core problem:** Agents and automation workflows need trustworthy, current web/source updates, but most RSS/feed tools are built around human dashboards, widgets, or raw XML.

**Why alternatives fall short:**
- RSS.app is strong at feed generation/widgets, but is not visibly positioned as typed context infrastructure for agents.
- Reader tools focus on human consumption and analyst workflows.
- Scraping tools provide crawl/extract primitives but not hosted feed contracts, replay, webhooks, widgets, and semantic feed memory in one product.

**What it costs them:** Time rebuilding source ingestion, brittle agent workflows, missed updates, duplicate alerts, low-confidence summaries, and unclear provenance.

**Emotional tension:** Builders want agents to act on live information, but do not trust brittle scrapes or opaque summaries.

## Competitive Landscape
**Direct:** RSS.app — strong no-code feed generation/widgets; weaker visible agent-native contract, semantic memory, MCP, and provenance positioning.

**Secondary:** Inoreader, Feedly — strong feed intelligence and analyst workflows; less focused on developer/agent delivery contracts.

**Indirect:** Firecrawl, Exa, generic scraping APIs — agent-native retrieval/extraction primitives; less focused on persistent hosted feeds, widgets, replay, and signed delivery.

## Differentiation
**Key differentiators:**
- Prompt-built feed scaffolding.
- RSS/JSON/NDJSON delivery from one feed contract.
- MCP-compatible tools/resources from beta.
- NVIDIA NIM/custom embedding layer for semantic filtering and retrieval.
- Provenance, extraction receipts, and delivery receipts.
- Signed webhooks and private read tokens.

**How we do it differently:** We treat feeds as durable data contracts and agent resources, not just XML endpoints or widgets.

**Why that's better:** Agents get stable, concise, verifiable inputs with replay and provenance, while humans still get useful dashboards and embeds.

**Why customers choose us:** They need live source intelligence that can be consumed by agents without fragile one-off scraping infrastructure.

## Objections
| Objection | Response |
|-----------|----------|
| RSS.app already does feeds and widgets. | We match the useful feed/widget surface, then add agent contracts: semantic memory, NDJSON replay, MCP-compatible tools, receipts, and signed delivery. |
| Why not use a scraper API? | Scraper APIs extract pages. This product maintains feeds, refreshes, dedupes, caches, signs delivery, and exposes agent-ready outputs. |
| Can I trust AI summaries? | Every transformed item keeps source URL, fetch time, extraction confidence, and provenance; summaries are optional enrichments, not hidden truth. |

**Anti-persona:** Users who only need a generic consumer RSS reader, social media feed widget, or high-volume scraping platform from day one.

## Switching Dynamics
**Push:** Existing RSS/feed tools are too dashboard/widget-oriented; generic scrapers require too much glue code.

**Pull:** Prompt-built feeds, semantic filters, MCP-compatible access, signed delivery, and provenance.

**Habit:** Users already know RSS.app, Inoreader, Feedly, Firecrawl, or custom scripts.

**Anxiety:** Accuracy of extraction, model reliability, refresh limits, and whether agent delivery will stay stable.

## Customer Language
**How they describe the problem:**
- "I need a feed my agent can actually consume."
- "RSS is useful, but XML is not enough."
- "I want to monitor this topic without building another scraper."
- "Show me why this item matched."

**How they describe us:**
- "RSS.app for AI agents."
- "Prompt-built feeds with semantic memory."
- "A source layer for agent workflows."

**Words to use:** agent-ready, feed contract, semantic feed, source memory, replay, provenance, signed delivery, MCP, webhook, RSS, JSON Feed.

**Words to avoid:** generic reader, social widget platform, black-box summary, scraping at scale.

**Glossary:**
| Term | Meaning |
|------|---------|
| Feed contract | Stable output schema for a feed across RSS, JSON, NDJSON, webhook, and MCP-compatible access |
| Source memory | Stored item history, embeddings, provenance, and user feedback for a source/topic |
| Replay cursor | Cursor that lets agents read feed events incrementally |
| Extraction receipt | Record of how and when an item was fetched, extracted, transformed, and scored |

## Brand Voice
**Tone:** Technical, direct, precise.

**Style:** Infrastructure-first, concise, evidence-backed.

**Personality:** Reliable, sharp, agent-native, pragmatic.

**Visual direction:** Dark technical infrastructure with source/data provenance, structured signal paths, precise typography, deep near-black base, electric cyan/blue signal accents, warm amber proof/receipt accents, and restrained high-contrast panels. Avoid generic RSS orange, social-media collage styling, and decorative neon-glass excess.

## Proof Points
**Metrics:** None yet; beta should track feed creation, refresh success, duplicate rate, semantic match quality, webhook delivery success, and MCP/API usage.

**Customers:** Invite-code beta only.

**Testimonials:** None yet.

**Value themes:**
| Theme | Proof |
|-------|-------|
| Agent-native delivery | RSS, JSON, NDJSON, webhooks, API keys, MCP-compatible tools/resources |
| Trustworthy source intelligence | Provenance, extraction receipts, source URLs, timestamps, confidence |
| Semantic filtering | NVIDIA NIM/custom embeddings, Vectorize-backed retrieval, explainable matches |
| Operational reliability | D1 control plane, R2/KV delivery cache, Queues, per-feed Durable Object coordination |

## Goals
**Business goal:** Launch an invite-code public beta that proves demand for agent-ready feed infrastructure.

**Conversion action:** Request or redeem invite code; create first agent-ready feed.

**Current metrics:** None yet.

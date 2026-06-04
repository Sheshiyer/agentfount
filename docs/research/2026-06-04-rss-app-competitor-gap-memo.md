# RSS.app Competitor Gap Memo

## Summary
The best public beta positioning is:

> RSS.app for AI agents: prompt-built feeds with semantic memory, MCP resources, and signed delivery.

RSS.app is strong at no-code RSS generation, filters, bundles, collections, widgets, bots/alerts, webhooks, and AI summaries. The gap is not "make another RSS widget builder." The gap is an agent-native feed infrastructure product where feeds are typed, searchable, replayable, signed, and explainable.

## Evidence
- RSS.app describes itself as a platform to create, manage, and display RSS feeds from websites and social media channels, with feeds, bundles, collections, alerts, explore/topic feeds, generator/builder, widgets, filters, and feed overview controls.
  - Source: https://help.rss.app/en/articles/11124064-how-to-use-rss-app-your-quick-start-guide
- RSS.app's core feature page lists custom feed generation, smart filters, feed organization, newsletter-to-feed, bots/notifications, widgets/embeds, translation, API/webhooks, and AI brief features.
  - Source: https://help.rss.app/en/articles/10729478-what-is-rss-app
- RSS.app AI Brief generates structured summaries from feed articles, can schedule summaries, and can deliver summaries to Discord, Telegram, Slack, email, webhooks, widgets, and XML output.
  - Source: https://help.rss.app/en/articles/14488592-guide-to-ai-brief
- RSS.app Webhooks send updates when new posts are added to feeds or bundles.
  - Source: https://help.rss.app/en/articles/10922911-webhooks
- Feedly shows demand for AI-powered intelligence feeds, grounded answers, source citations, AI models, and API/integration delivery for analyst workflows.
  - Source: https://feedly.com/
  - Source: https://feedly.com/ai
  - Source: https://docs.feedly.com/article/739-ai-feeds-for-threat-intelligence
- Inoreader shows the power-user RSS/automation lane: API access, rules, filters, webhooks, summaries, and intelligence reports.
  - Source: https://www.inoreader.com/developers/api-endpoint
  - Source: https://www.inoreader.com/blog/
  - Source: https://www.inoreader.com/blog/2026/03/automated-intelligence-reports-for-insights-delivered-to-you.html

## Strategic Gaps
### 1. Agent-Consumable Feed Contracts
RSS output alone is too weak for agents. The product should expose typed context objects:
- RSS 2.0.
- JSON Feed.
- NDJSON event stream with replay cursor.
- Markdown snapshot.
- Canonical article body/excerpt.
- Source URL and fetched URL.
- Content hash.
- Extraction confidence.
- Crawl timestamp.
- Change diff.
- Provenance links.
- Signed delivery receipts.

JSON Feed can be the developer baseline, with an `_agent` extension for embeddings, topics, evidence, provenance, and tool-call-safe summaries.

### 2. AI-Assisted Scaffolding
RSS.app's builder model is still mostly point-and-click. The beta should let users say:

> Watch this pricing page for plan changes and send agent-ready deltas.

Then the product should generate:
- Source list.
- Extraction strategy.
- Selectors or extraction hints.
- Refresh cadence.
- Delivery schema.
- Preview.
- Auto-repair rules.
- Approval boundary before jobs run at scale.

### 3. Semantic Topic Intelligence
RSS.app has keyword filters and AI Brief topic filters, but the visible product is not positioned as semantic retrieval infrastructure.

Beta wedge:
- Per-item embeddings.
- Topic clustering.
- Novelty scoring.
- Cross-source dedupe.
- Saved semantic queries as feeds.
- "Why this matched" explanations.

### 4. API, MCP, And Webhook Delivery
The beta should not wait to become agent-native. Minimum public beta surface:
- API keys with scoped access.
- Signed webhooks.
- NDJSON/replay endpoint.
- Remote MCP-compatible endpoint.
- Tools: `create_feed`, `test_extraction`, `query_items`, `subscribe_webhook`, `summarize_cluster`.
- Resources: `feed://`, `item://`, `topic://`, `source://`.

### 5. Cloudflare-Native Execution
The architecture should fit the product:
- Workers for API, public delivery, and MCP-compatible endpoints.
- Cron/scheduler for polling.
- Queues for fetch, enrichment, embedding, snapshot rebuild, and webhook delivery.
- One `FeedCoordinator` Durable Object per feed for refresh locking, idempotency, and backoff.
- D1 for relational control-plane truth.
- R2 for raw HTML/Markdown snapshots and rendered feed outputs.
- KV/Cache API for hot public delivery.
- Vectorize plus NVIDIA NIM/custom embedding providers behind beta flags.
- Browser Rendering only after static extraction is proven insufficient.

## Beta Demo Priorities
1. URL-to-agent-feed: enter a URL, extract updates, expose RSS/JSON/NDJSON and provenance.
2. Semantic topic feed: enter a topic, scaffold sources/rules, store embeddings, query matched items.
3. Remote agent delivery: API key or MCP-compatible tool queries items and subscribes a signed webhook.

## Product Rule
Avoid a generic reader UI. The public beta should look like infrastructure:

- Create feed.
- Inspect evidence.
- Tune rules.
- Connect agent.
- Verify delivery.

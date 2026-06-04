# Feed Item And Delivery Output Contract

Owning issue: `AF-003`

Status: frozen for Phase 2 implementation.

## Canonical Feed Item

Every extracted update becomes one canonical item before delivery rendering.

Required fields:

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | prefixed `item_` |
| `tenant_id` | string | owner tenant |
| `feed_id` | string | owning feed |
| `source_id` | string | source that produced item |
| `canonical_url` | string | normalized dedupe URL |
| `source_url` | string | raw source URL |
| `title` | string | required after normalization |
| `summary` | string/null | extraction or AI summary |
| `content_excerpt` | string/null | bounded text excerpt |
| `author` | string/null | source-provided author |
| `image_url` | string/null | canonical image |
| `published_at` | string/null | source publication time |
| `fetched_at` | string | fetch time |
| `hash` | string | content hash for dedupe |
| `status` | enum | `active`, `hidden`, `pinned`, `duplicate`, `error` |
| `extraction_method` | enum | `rss`, `atom`, `static_html`, `browser_rendered`, `manual` |
| `extraction_confidence` | number | 0 to 1 |
| `relevance_score` | number/null | semantic match score |
| `tags` | string[] | bounded tags/entities |
| `receipt_id` | string/null | latest extraction/transform receipt |

See `docs/contracts/samples/feed-item.json`.

## RSS XML Contract

Route: `/f/:slug/rss.xml` and `/f/:slug.xml`

Rules:

- RSS 2.0 output.
- `channel.title` uses feed name.
- `channel.link` uses public feed preview URL.
- `channel.description` uses feed description.
- `item.guid` uses canonical URL when stable, otherwise item id with `isPermaLink=false`.
- `item.link` uses canonical URL.
- `item.pubDate` uses `published_at` or `fetched_at`.
- `item.description` uses escaped summary or content excerpt.
- Extension namespace may include AgentFount receipt metadata later, but MVP RSS must remain standard-reader compatible.

## JSON Feed Contract

Route: `/f/:slug/feed.json` and `/f/:slug.json`

Base: JSON Feed v1.1-compatible shape.

Required top-level fields:

- `version`
- `title`
- `home_page_url`
- `feed_url`
- `description`
- `items`
- `_agentfount`

Each `items[]` entry includes:

- `id`
- `url`
- `title`
- `content_text`
- `summary`
- `date_published`
- `date_modified`
- `authors`
- `image`
- `tags`
- `_agentfount`

See `docs/contracts/samples/json-feed.json`.

## NDJSON Replay Contract

Route: `/f/:slug/events.ndjson`

Each line is a standalone JSON event.

Event fields:

- `event_id`
- `event_type`
- `cursor`
- `feed_id`
- `item_id`
- `occurred_at`
- `item`
- `receipt`

Supported MVP event types:

- `item.created`
- `item.updated`
- `item.hidden`
- `item.pinned`
- `feed.snapshot_rebuilt`

Cursor format:

```text
rc_{feed_id}_{monotonic_sequence}_{event_id}
```

See `docs/contracts/samples/ndjson-event.json`.

## Webhook Payload Contract

Webhook payloads use the same event shape as NDJSON with extra delivery metadata.

Headers:

- `X-AgentFount-Event`
- `X-AgentFount-Delivery`
- `X-AgentFount-Timestamp`
- `X-AgentFount-Signature`

Signature:

```text
hmac_sha256(signing_secret, timestamp + "." + raw_body)
```

See `docs/contracts/samples/webhook-payload.json`.

## MCP Resource Contract

Resources:

- `feed://{feed_id}` returns feed contract summary and endpoints.
- `item://{item_id}` returns canonical item plus receipts.
- `topic://{topic_id}` returns topic intent and semantic rules.
- `source://{source_id}` returns source health and extraction metadata.

Tool responses must default to concise payloads:

```json
{
  "ok": true,
  "result": {},
  "receipts": [],
  "next_cursor": null
}
```

Detailed mode may include extraction traces, full receipt ledger, and semantic match explanations.

## Snapshot Storage Contract

Rendered snapshots are referenced from D1 and stored in R2:

```text
feeds/{feed_id}/snapshots/{format}/{snapshot_id}
feeds/{feed_id}/receipts/{receipt_id}.json
feeds/{feed_id}/raw/{source_id}/{run_id}.json
```

`feed_snapshots.format` values:

- `rss`
- `json`
- `ndjson_index`
- `widget_html`
- `widget_js`

## Validation For AF-003

- Canonical item fields are explicit.
- RSS, JSON Feed, NDJSON, webhook, and MCP output shapes are defined.
- Sample payloads exist and are valid JSON where applicable.
- Privacy and cache expectations are represented in route/API contract.

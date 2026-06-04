# AI And Embedding Provider Contract

Owning issue: `AF-005`

Status: frozen for Phase 2 implementation.

## Provider Principles

- Provider calls sit behind interfaces from day one.
- Tests use mocks and fixtures, not live NVIDIA NIM calls.
- Provider secrets are never stored in source or sent to widgets.
- Scaffolding creates drafts only; approval is required before external refresh jobs run.
- Embedding model choice is versioned per item embedding.
- Semantic filtering can be disabled per tenant/feed through beta flags.

## Interfaces

### ScaffoldProvider

Input:

```json
{
  "intent": "GPU infrastructure watchlist",
  "purpose": "agent_monitoring",
  "seed_urls": [],
  "tenant_context": {
    "beta_limits": {
      "max_sources": 5,
      "minimum_refresh_minutes": 15
    }
  }
}
```

Output: `ScaffoldDraft`

See `docs/contracts/samples/scaffold-draft.json`.

### SummaryProvider

Input:

```json
{
  "item_id": "item_...",
  "title": "string",
  "content_excerpt": "bounded text",
  "source_url": "https://example.com/post"
}
```

Output:

```json
{
  "summary": "bounded summary",
  "tags": ["gpu", "inference"],
  "confidence": 0.86,
  "model": "provider/model",
  "receipt": {
    "prompt_version": "summary-v1",
    "created_at": "2026-06-04T16:00:00.000Z"
  }
}
```

### EmbeddingProvider

Input:

```json
{
  "texts": [
    {
      "id": "item_01",
      "text": "title + summary + excerpt"
    }
  ],
  "model": "nvidia/nv-embedqa-e5-v5"
}
```

Output:

```json
{
  "model": "nvidia/nv-embedqa-e5-v5",
  "dimension": 1024,
  "vectors": [
    {
      "id": "item_01",
      "values": [0.01, -0.02],
      "input_tokens": 128
    }
  ]
}
```

### ExtractionAdvisor

Input:

```json
{
  "source_url": "https://example.com",
  "static_extraction_result": {
    "confidence": 0.22,
    "reason": "no_article_nodes"
  }
}
```

Output:

```json
{
  "recommendation": "browser_rendering",
  "selectors": [],
  "confidence": 0.74,
  "reason": "static extraction did not find stable article nodes"
}
```

## Scaffold Draft Contract

Required fields:

- `draft_id`
- `intent`
- `feed`
- `sources`
- `rules`
- `delivery_profiles`
- `approval_boundary`
- `model_receipt`

Source candidates include:

- `title`
- `url`
- `source_type`: `website`, `native_rss`, `rss_discovered`
- `reason`
- `confidence`

Rules include:

- `include_keyword`
- `exclude_keyword`
- `include_semantic`
- `exclude_semantic`
- `domain_block`

Delivery profiles include:

- `rss`
- `json`
- `ndjson`
- `webhook`
- `mcp`
- `widget`

Approval boundary must include:

```json
{
  "external_refresh_jobs_allowed": false,
  "requires_invite": true,
  "requires_user_approval": true
}
```

## NVIDIA NIM Candidate Evaluation

Initial embedding candidates:

- `nvidia/nv-embedqa-e5-v5`
- `nvidia/llama-3.2-nv-embedqa-1b-v2`

Selection criteria:

- current availability in NIM list
- latency
- cost
- vector dimensions
- retrieval quality against fixture topics
- stability of model/version naming
- compatibility with Vectorize dimensions

The implementation should support model polling/evaluation before hard-selecting a production default.

## Vectorize Namespace Contract

Namespace pattern:

```text
tenant:{tenant_id}:feed:{feed_id}
```

Vector id pattern:

```text
item:{item_id}:model:{model_slug}
```

Metadata:

```json
{
  "tenant_id": "ten_...",
  "feed_id": "feed_...",
  "item_id": "item_...",
  "source_id": "src_...",
  "model": "nvidia/nv-embedqa-e5-v5",
  "content_hash": "sha256...",
  "created_at": "2026-06-04T16:00:00.000Z"
}
```

## Semantic Rule Contract

Semantic rule match output:

```json
{
  "rule_id": "rule_...",
  "mode": "include",
  "query": "GPU cluster infrastructure and inference servers",
  "threshold": 0.72,
  "score": 0.84,
  "matched": true,
  "explanation": "Item discusses Blackwell inference server deployment."
}
```

Rules:

- Include rules must meet threshold.
- Exclude rules remove items when threshold is met.
- Keyword/domain rules run before semantic rules when they produce a hard block.
- Match explanations are stored for debug/detail views, not always rendered publicly.

## Failure And Fallback

Provider failures:

- record a receipt with provider, model, request id when available, and safe error code.
- do not block RSS/JSON delivery of raw extracted item.
- semantic filtering falls back to keyword/domain rules.
- retry only through queue policy, not tight request loops.

## Validation For AF-005

- Provider interfaces are explicit.
- Scaffold draft sample exists.
- NIM candidate selection criteria are explicit.
- Vectorize namespace and metadata are explicit.
- Semantic rule behavior is explicit.
- Approval boundary prevents refresh jobs before user/invite approval.

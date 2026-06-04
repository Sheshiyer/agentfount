export type Tenant = {
  id: string;
  clerk_owner_user_id: string;
  beta_status: "invited" | "active" | "suspended";
  plan: "beta" | string;
  max_feeds: number;
  max_sources_per_feed: number;
  max_retained_items_per_feed: number;
  minimum_refresh_minutes: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type TenantMember = {
  id: string;
  tenant_id: string;
  clerk_user_id: string;
  role: "owner" | "admin" | "member";
  created_at: string;
};

export type InviteCode = {
  id: string;
  code_hash: string;
  status: "unused" | "redeemed" | "expired" | "revoked";
  max_redemptions: number;
  redemption_count: number;
  issued_by_clerk_user_id: string | null;
  redeemed_by_clerk_user_id: string | null;
  redeemed_tenant_id: string | null;
  expires_at: string | null;
  created_at: string;
  redeemed_at: string | null;
  revoked_at: string | null;
};

export type ApiKey = {
  id: string;
  tenant_id: string;
  feed_id: string | null;
  key_hash: string;
  prefix: string;
  name: string;
  scopes: string;
  status: "active" | "revoked" | "expired";
  expires_at: string | null;
  last_used_at: string | null;
  created_at: string;
  revoked_at: string | null;
};

export type Topic = {
  id: string;
  tenant_id: string;
  intent: string;
  purpose: string | null;
  scaffold_status: "draft" | "approved" | "rejected" | "created";
  scaffold_provider: string | null;
  scaffold_model: string | null;
  scaffold_receipt_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Feed = {
  id: string;
  tenant_id: string;
  topic_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  status: "draft" | "active" | "paused" | "error" | "archived";
  visibility: "public" | "private" | "draft";
  refresh_cadence_minutes: number;
  last_refreshed_at: string | null;
  last_error: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type Source = {
  id: string;
  tenant_id: string;
  feed_id: string;
  url: string;
  canonical_url: string | null;
  source_type: "website" | "native_rss" | "rss_discovered";
  extraction_method: "rss" | "atom" | "static_html" | "browser_rendered" | "manual" | null;
  health_status: "unknown" | "healthy" | "stale" | "failing" | "blocked";
  last_checked_at: string | null;
  last_error: string | null;
  created_at: string;
  updated_at: string;
};

export type FeedRule = {
  id: string;
  tenant_id: string;
  feed_id: string;
  rule_type: "keyword" | "semantic" | "domain" | "metadata";
  mode: "include" | "exclude" | "block" | "pin" | "hide";
  value: string;
  threshold: number | null;
  enabled: number;
  created_at: string;
  updated_at: string;
};

export type FeedItem = {
  id: string;
  tenant_id: string;
  feed_id: string;
  source_id: string;
  canonical_url: string;
  source_url: string;
  title: string;
  summary: string | null;
  content_excerpt: string | null;
  author: string | null;
  image_url: string | null;
  published_at: string | null;
  fetched_at: string;
  hash: string;
  status: "active" | "hidden" | "pinned" | "duplicate" | "error";
  extraction_method: "rss" | "atom" | "static_html" | "browser_rendered" | "manual";
  extraction_confidence: number;
  relevance_score: number | null;
  tags_json: string;
  receipt_id: string | null;
  created_at: string;
  updated_at: string;
};

export type FeedSnapshot = {
  id: string;
  tenant_id: string;
  feed_id: string;
  format: "rss" | "json" | "ndjson_index" | "widget_html" | "widget_js";
  r2_key: string;
  etag: string;
  item_count: number;
  stale: number;
  generated_at: string;
  created_at: string;
};

export type RefreshRun = {
  id: string;
  tenant_id: string;
  feed_id: string;
  trigger: "manual" | "scheduled" | "scaffold_approval" | "api";
  status: "queued" | "running" | "complete" | "failed" | "dead_letter";
  items_found: number;
  items_created: number;
  items_updated: number;
  error: string | null;
  started_at: string | null;
  finished_at: string | null;
  created_at: string;
};

export type RefreshJob = {
  id: string;
  tenant_id: string;
  feed_id: string;
  refresh_run_id: string | null;
  queue_name: string;
  idempotency_key: string;
  payload_json: string;
  attempt: number;
  status: "queued" | "running" | "complete" | "failed" | "dead_letter";
  last_error: string | null;
  created_at: string;
  updated_at: string;
};

export type JobReceipt = {
  id: string;
  tenant_id: string;
  feed_id: string | null;
  item_id: string | null;
  refresh_run_id: string | null;
  receipt_type: "extraction" | "transform" | "embedding" | "snapshot" | "delivery" | "auth";
  status: "pending" | "verified" | "failed";
  body_json: string;
  signature_fragment: string | null;
  created_at: string;
};

export type Webhook = {
  id: string;
  tenant_id: string;
  feed_id: string;
  endpoint_url: string;
  signing_secret_ref: string;
  events_json: string;
  status: "active" | "disabled" | "failing";
  created_at: string;
  updated_at: string;
};

export type Widget = {
  id: string;
  tenant_id: string;
  feed_id: string | null;
  bundle_id: string | null;
  widget_token_hash: string;
  layout: "list" | "ticker" | "wall" | "compact";
  theme_json: string;
  status: "active" | "disabled";
  created_at: string;
  updated_at: string;
};

export type UsageSnapshot = {
  feed_count: number;
  source_count: number;
  active_item_count: number;
  api_key_count: number;
  webhook_count: number;
  widget_count: number;
};

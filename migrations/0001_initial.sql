-- AgentFount MVP control-plane schema.
-- Contract owner: AF-002.

PRAGMA foreign_keys = ON;

CREATE TABLE tenants (
  id TEXT PRIMARY KEY,
  clerk_owner_user_id TEXT NOT NULL UNIQUE,
  beta_status TEXT NOT NULL DEFAULT 'invited' CHECK (beta_status IN ('invited', 'active', 'suspended')),
  plan TEXT NOT NULL DEFAULT 'beta',
  max_feeds INTEGER NOT NULL DEFAULT 10,
  max_sources_per_feed INTEGER NOT NULL DEFAULT 5,
  max_retained_items_per_feed INTEGER NOT NULL DEFAULT 100,
  minimum_refresh_minutes INTEGER NOT NULL DEFAULT 15,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);

CREATE TABLE tenant_members (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  clerk_user_id TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'owner' CHECK (role IN ('owner', 'admin', 'member')),
  created_at TEXT NOT NULL,
  UNIQUE (tenant_id, clerk_user_id)
);

CREATE INDEX idx_tenant_members_clerk_user_id ON tenant_members(clerk_user_id);

CREATE TABLE invite_codes (
  id TEXT PRIMARY KEY,
  code_hash TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'unused' CHECK (status IN ('unused', 'redeemed', 'expired', 'revoked')),
  max_redemptions INTEGER NOT NULL DEFAULT 1,
  redemption_count INTEGER NOT NULL DEFAULT 0,
  issued_by_clerk_user_id TEXT,
  redeemed_by_clerk_user_id TEXT,
  redeemed_tenant_id TEXT REFERENCES tenants(id) ON DELETE SET NULL,
  expires_at TEXT,
  created_at TEXT NOT NULL,
  redeemed_at TEXT,
  revoked_at TEXT
);

CREATE TABLE api_keys (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT,
  key_hash TEXT NOT NULL UNIQUE,
  prefix TEXT NOT NULL,
  name TEXT NOT NULL,
  scopes TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked', 'expired')),
  expires_at TEXT,
  last_used_at TEXT,
  created_at TEXT NOT NULL,
  revoked_at TEXT
);

CREATE INDEX idx_api_keys_tenant_id ON api_keys(tenant_id);
CREATE INDEX idx_api_keys_feed_id ON api_keys(feed_id);

CREATE TABLE topics (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  intent TEXT NOT NULL,
  purpose TEXT,
  scaffold_status TEXT NOT NULL DEFAULT 'draft' CHECK (scaffold_status IN ('draft', 'approved', 'rejected', 'created')),
  scaffold_provider TEXT,
  scaffold_model TEXT,
  scaffold_receipt_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_topics_tenant_id ON topics(tenant_id);

CREATE TABLE feeds (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  topic_id TEXT REFERENCES topics(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'error', 'archived')),
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private', 'draft')),
  refresh_cadence_minutes INTEGER NOT NULL DEFAULT 15,
  last_refreshed_at TEXT,
  last_error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  UNIQUE (tenant_id, slug)
);

CREATE INDEX idx_feeds_tenant_id ON feeds(tenant_id);
CREATE INDEX idx_feeds_slug_visibility ON feeds(slug, visibility);
CREATE INDEX idx_feeds_status_refresh ON feeds(status, last_refreshed_at);

CREATE TABLE sources (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  canonical_url TEXT,
  source_type TEXT NOT NULL CHECK (source_type IN ('website', 'native_rss', 'rss_discovered')),
  extraction_method TEXT CHECK (extraction_method IN ('rss', 'atom', 'static_html', 'browser_rendered', 'manual')),
  health_status TEXT NOT NULL DEFAULT 'unknown' CHECK (health_status IN ('unknown', 'healthy', 'stale', 'failing', 'blocked')),
  last_checked_at TEXT,
  last_error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (feed_id, url)
);

CREATE INDEX idx_sources_feed_id ON sources(feed_id);
CREATE INDEX idx_sources_health_status ON sources(health_status);

CREATE TABLE feed_rules (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  rule_type TEXT NOT NULL CHECK (rule_type IN ('keyword', 'semantic', 'domain', 'metadata')),
  mode TEXT NOT NULL CHECK (mode IN ('include', 'exclude', 'block', 'pin', 'hide')),
  value TEXT NOT NULL,
  threshold REAL,
  enabled INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_feed_rules_feed_id ON feed_rules(feed_id);
CREATE INDEX idx_feed_rules_type_mode ON feed_rules(rule_type, mode);

CREATE TABLE feed_items (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES sources(id) ON DELETE CASCADE,
  canonical_url TEXT NOT NULL,
  source_url TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT,
  content_excerpt TEXT,
  author TEXT,
  image_url TEXT,
  published_at TEXT,
  fetched_at TEXT NOT NULL,
  hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'hidden', 'pinned', 'duplicate', 'error')),
  extraction_method TEXT NOT NULL CHECK (extraction_method IN ('rss', 'atom', 'static_html', 'browser_rendered', 'manual')),
  extraction_confidence REAL NOT NULL DEFAULT 0,
  relevance_score REAL,
  tags_json TEXT NOT NULL DEFAULT '[]',
  receipt_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (feed_id, canonical_url),
  UNIQUE (feed_id, hash)
);

CREATE INDEX idx_feed_items_feed_published ON feed_items(feed_id, published_at DESC);
CREATE INDEX idx_feed_items_feed_status ON feed_items(feed_id, status);
CREATE INDEX idx_feed_items_source_id ON feed_items(source_id);

CREATE TABLE item_embeddings (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL REFERENCES feed_items(id) ON DELETE CASCADE,
  vector_id TEXT NOT NULL UNIQUE,
  provider TEXT NOT NULL,
  model TEXT NOT NULL,
  dimensions INTEGER NOT NULL,
  content_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (item_id, model, content_hash)
);

CREATE INDEX idx_item_embeddings_feed_id ON item_embeddings(feed_id);
CREATE INDEX idx_item_embeddings_item_id ON item_embeddings(item_id);

CREATE TABLE feed_snapshots (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  format TEXT NOT NULL CHECK (format IN ('rss', 'json', 'ndjson_index', 'widget_html', 'widget_js')),
  r2_key TEXT NOT NULL,
  etag TEXT NOT NULL,
  item_count INTEGER NOT NULL DEFAULT 0,
  stale INTEGER NOT NULL DEFAULT 0,
  generated_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX idx_feed_snapshots_feed_format ON feed_snapshots(feed_id, format, generated_at DESC);

CREATE TABLE bundles (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private', 'draft')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (tenant_id, slug)
);

CREATE TABLE bundle_feeds (
  id TEXT PRIMARY KEY,
  bundle_id TEXT NOT NULL REFERENCES bundles(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  UNIQUE (bundle_id, feed_id)
);

CREATE TABLE widgets (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT REFERENCES feeds(id) ON DELETE CASCADE,
  bundle_id TEXT REFERENCES bundles(id) ON DELETE CASCADE,
  widget_token_hash TEXT NOT NULL UNIQUE,
  layout TEXT NOT NULL DEFAULT 'list' CHECK (layout IN ('list', 'ticker', 'wall', 'compact')),
  theme_json TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE refresh_runs (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  trigger TEXT NOT NULL CHECK (trigger IN ('manual', 'scheduled', 'scaffold_approval', 'api')),
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'running', 'complete', 'failed', 'dead_letter')),
  items_found INTEGER NOT NULL DEFAULT 0,
  items_created INTEGER NOT NULL DEFAULT 0,
  items_updated INTEGER NOT NULL DEFAULT 0,
  error TEXT,
  started_at TEXT,
  finished_at TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX idx_refresh_runs_feed_created ON refresh_runs(feed_id, created_at DESC);
CREATE INDEX idx_refresh_runs_status ON refresh_runs(status);

CREATE TABLE refresh_jobs (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  refresh_run_id TEXT REFERENCES refresh_runs(id) ON DELETE SET NULL,
  queue_name TEXT NOT NULL,
  idempotency_key TEXT NOT NULL UNIQUE,
  payload_json TEXT NOT NULL,
  attempt INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'running', 'complete', 'failed', 'dead_letter')),
  last_error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_refresh_jobs_feed_id ON refresh_jobs(feed_id);
CREATE INDEX idx_refresh_jobs_status ON refresh_jobs(status);

CREATE TABLE job_receipts (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT REFERENCES feeds(id) ON DELETE CASCADE,
  item_id TEXT REFERENCES feed_items(id) ON DELETE SET NULL,
  refresh_run_id TEXT REFERENCES refresh_runs(id) ON DELETE SET NULL,
  receipt_type TEXT NOT NULL CHECK (receipt_type IN ('extraction', 'transform', 'embedding', 'snapshot', 'delivery', 'auth')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'verified', 'failed')),
  body_json TEXT NOT NULL,
  signature_fragment TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX idx_job_receipts_feed_id ON job_receipts(feed_id);
CREATE INDEX idx_job_receipts_item_id ON job_receipts(item_id);

CREATE TABLE webhooks (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  feed_id TEXT NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  endpoint_url TEXT NOT NULL,
  signing_secret_ref TEXT NOT NULL,
  events_json TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled', 'failing')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_webhooks_feed_id ON webhooks(feed_id);

CREATE TABLE webhook_deliveries (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  webhook_id TEXT NOT NULL REFERENCES webhooks(id) ON DELETE CASCADE,
  event_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'delivered', 'retrying', 'failed')),
  attempt INTEGER NOT NULL DEFAULT 0,
  response_status INTEGER,
  response_body_excerpt TEXT,
  error TEXT,
  created_at TEXT NOT NULL,
  delivered_at TEXT,
  UNIQUE (webhook_id, event_id)
);

CREATE INDEX idx_webhook_deliveries_webhook_created ON webhook_deliveries(webhook_id, created_at DESC);
CREATE INDEX idx_webhook_deliveries_status ON webhook_deliveries(status);

CREATE TABLE clerk_webhook_events (
  id TEXT PRIMARY KEY,
  clerk_event_id TEXT NOT NULL UNIQUE,
  event_type TEXT NOT NULL,
  processed INTEGER NOT NULL DEFAULT 0,
  body_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  processed_at TEXT
);

CREATE TABLE usage_events (
  id TEXT PRIMARY KEY,
  tenant_id TEXT REFERENCES tenants(id) ON DELETE SET NULL,
  feed_id TEXT REFERENCES feeds(id) ON DELETE SET NULL,
  event_name TEXT NOT NULL,
  properties_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);

CREATE INDEX idx_usage_events_tenant_created ON usage_events(tenant_id, created_at DESC);
CREATE INDEX idx_usage_events_name_created ON usage_events(event_name, created_at DESC);

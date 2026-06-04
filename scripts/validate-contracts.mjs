import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const requiredFiles = [
  "docs/contracts/README.md",
  "docs/contracts/routes-and-api.md",
  "docs/contracts/d1-schema-and-repositories.md",
  "docs/contracts/feed-output-contract.md",
  "docs/contracts/auth-access-contract.md",
  "docs/contracts/ai-embedding-contract.md",
  "docs/contracts/validation-baseline.md",
  "migrations/0001_initial.sql",
  "docs/contracts/samples/feed-item.json",
  "docs/contracts/samples/json-feed.json",
  "docs/contracts/samples/ndjson-event.json",
  "docs/contracts/samples/webhook-payload.json",
  "docs/contracts/samples/scaffold-draft.json",
];

const root = process.cwd();
const missing = requiredFiles.filter((file) => !existsSync(join(root, file)));

if (missing.length > 0) {
  console.error("Missing contract files:");
  for (const file of missing) {
    console.error(`- ${file}`);
  }
  process.exit(1);
}

for (const file of requiredFiles.filter((name) => name.endsWith(".json"))) {
  try {
    JSON.parse(readFileSync(join(root, file), "utf8"));
  } catch (error) {
    console.error(`Invalid JSON in ${file}`);
    console.error(error);
    process.exit(1);
  }
}

const migration = readFileSync(join(root, "migrations/0001_initial.sql"), "utf8");
const requiredTables = [
  "tenants",
  "tenant_members",
  "invite_codes",
  "api_keys",
  "topics",
  "feeds",
  "sources",
  "feed_rules",
  "feed_items",
  "item_embeddings",
  "feed_snapshots",
  "bundles",
  "bundle_feeds",
  "widgets",
  "refresh_runs",
  "refresh_jobs",
  "job_receipts",
  "webhooks",
  "webhook_deliveries",
  "clerk_webhook_events",
  "usage_events",
];

const missingTables = requiredTables.filter((table) => !migration.includes(`CREATE TABLE ${table}`));

if (missingTables.length > 0) {
  console.error("Migration is missing required tables:");
  for (const table of missingTables) {
    console.error(`- ${table}`);
  }
  process.exit(1);
}

console.log(`Contract validation passed: ${requiredFiles.length} files, ${requiredTables.length} tables, 5 JSON samples.`);

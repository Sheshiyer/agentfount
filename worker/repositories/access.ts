import { encodeJsonArray } from "../db/json.ts";
import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { all, first, run, type Database } from "../db/query.ts";
import { notFound } from "../db/errors.ts";
import type { ApiKey } from "./types.ts";

export class ApiKeyRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async createApiKey(input: {
    tenantId: string;
    keyHash: string;
    prefix: "af_live_" | "af_test_" | string;
    name: string;
    scopes: string[];
    feedId?: string | null;
    expiresAt?: string | null;
    id?: string;
  }): Promise<ApiKey> {
    const id = input.id ?? this.idFactory("key");

    await run(
      this.db,
      `INSERT INTO api_keys (
        id, tenant_id, feed_id, key_hash, prefix, name, scopes, status, expires_at, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)`,
      [
        id,
        input.tenantId,
        input.feedId ?? null,
        input.keyHash,
        input.prefix,
        input.name,
        encodeJsonArray(input.scopes),
        input.expiresAt ?? null,
        this.now(),
      ],
    );

    const apiKey = await first<ApiKey>(this.db, "SELECT * FROM api_keys WHERE id = ?", [id]);
    if (!apiKey) throw notFound("API key", { id });
    return apiKey;
  }

  async createReadToken(input: {
    tenantId: string;
    feedId: string;
    keyHash: string;
    name?: string;
    id?: string;
  }): Promise<ApiKey> {
    return this.createApiKey({
      tenantId: input.tenantId,
      feedId: input.feedId,
      keyHash: input.keyHash,
      prefix: "af_test_",
      name: input.name ?? "Feed read token",
      scopes: ["feeds:read", "items:read"],
      id: input.id,
    });
  }

  async findApiKeyByHash(keyHash: string): Promise<ApiKey | null> {
    return first<ApiKey>(this.db, "SELECT * FROM api_keys WHERE key_hash = ?", [keyHash]);
  }

  async listApiKeysForTenant(tenantId: string): Promise<ApiKey[]> {
    return all<ApiKey>(this.db, "SELECT * FROM api_keys WHERE tenant_id = ? ORDER BY created_at DESC", [tenantId]);
  }

  async revokeApiKey(input: { apiKeyId: string; tenantId: string }): Promise<ApiKey> {
    await run(
      this.db,
      "UPDATE api_keys SET status = 'revoked', revoked_at = ? WHERE id = ? AND tenant_id = ?",
      [this.now(), input.apiKeyId, input.tenantId],
    );

    const apiKey = await first<ApiKey>(this.db, "SELECT * FROM api_keys WHERE id = ? AND tenant_id = ?", [
      input.apiKeyId,
      input.tenantId,
    ]);
    if (!apiKey) throw notFound("API key", input);
    return apiKey;
  }
}

import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { first, run, type Database } from "../db/query.ts";
import { notFound } from "../db/errors.ts";
import type { Topic } from "./types.ts";

export class TopicRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async createDraft(input: {
    tenantId: string;
    intent: string;
    purpose?: string | null;
    scaffoldProvider?: string | null;
    scaffoldModel?: string | null;
    scaffoldReceiptId?: string | null;
    id?: string;
  }): Promise<Topic> {
    const now = this.now();
    const id = input.id ?? this.idFactory("topic");

    await run(
      this.db,
      `INSERT INTO topics (
        id, tenant_id, intent, purpose, scaffold_status, scaffold_provider,
        scaffold_model, scaffold_receipt_id, created_at, updated_at
      ) VALUES (?, ?, ?, ?, 'draft', ?, ?, ?, ?, ?)`,
      [
        id,
        input.tenantId,
        input.intent,
        input.purpose ?? null,
        input.scaffoldProvider ?? null,
        input.scaffoldModel ?? null,
        input.scaffoldReceiptId ?? null,
        now,
        now,
      ],
    );

    const topic = await this.getTopicForTenant({ topicId: id, tenantId: input.tenantId });
    if (!topic) throw notFound("Topic", { id });
    return topic;
  }

  async updateScaffoldStatus(input: {
    topicId: string;
    tenantId: string;
    status: Topic["scaffold_status"];
  }): Promise<Topic> {
    await run(
      this.db,
      "UPDATE topics SET scaffold_status = ?, updated_at = ? WHERE id = ? AND tenant_id = ?",
      [input.status, this.now(), input.topicId, input.tenantId],
    );
    const topic = await this.getTopicForTenant(input);
    if (!topic) throw notFound("Topic", input);
    return topic;
  }

  async getTopicForTenant(input: { topicId: string; tenantId: string }): Promise<Topic | null> {
    return first<Topic>(this.db, "SELECT * FROM topics WHERE id = ? AND tenant_id = ?", [input.topicId, input.tenantId]);
  }
}

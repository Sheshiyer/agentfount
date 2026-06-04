import { encodeJson } from "../db/json.ts";
import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { first, run, type Database } from "../db/query.ts";
import { notFound } from "../db/errors.ts";
import type { JobReceipt, RefreshJob, RefreshRun } from "./types.ts";
import { assertFeedBelongsToTenant } from "./tenants.ts";

export class JobRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async createRefreshRun(input: {
    tenantId: string;
    feedId: string;
    trigger: RefreshRun["trigger"];
    id?: string;
  }): Promise<RefreshRun> {
    await assertFeedBelongsToTenant(this.db, input);
    const now = this.now();
    const id = input.id ?? this.idFactory("run");

    await run(
      this.db,
      `INSERT INTO refresh_runs (id, tenant_id, feed_id, trigger, status, created_at)
       VALUES (?, ?, ?, ?, 'queued', ?)`,
      [id, input.tenantId, input.feedId, input.trigger, now],
    );

    const refreshRun = await first<RefreshRun>(this.db, "SELECT * FROM refresh_runs WHERE id = ?", [id]);
    if (!refreshRun) throw notFound("Refresh run", { id });
    return refreshRun;
  }

  async createRefreshJob(input: {
    tenantId: string;
    feedId: string;
    queueName: string;
    idempotencyKey: string;
    payload: unknown;
    refreshRunId?: string | null;
    id?: string;
  }): Promise<RefreshJob> {
    await assertFeedBelongsToTenant(this.db, input);
    const now = this.now();
    const id = input.id ?? this.idFactory("job");

    await run(
      this.db,
      `INSERT INTO refresh_jobs (
        id, tenant_id, feed_id, refresh_run_id, queue_name, idempotency_key,
        payload_json, attempt, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, 'queued', ?, ?)`,
      [
        id,
        input.tenantId,
        input.feedId,
        input.refreshRunId ?? null,
        input.queueName,
        input.idempotencyKey,
        encodeJson(input.payload),
        now,
        now,
      ],
    );

    const job = await first<RefreshJob>(this.db, "SELECT * FROM refresh_jobs WHERE id = ?", [id]);
    if (!job) throw notFound("Refresh job", { id });
    return job;
  }

  async recordJobAttempt(input: {
    jobId: string;
    status: RefreshJob["status"];
    error?: string | null;
  }): Promise<RefreshJob> {
    await run(
      this.db,
      `UPDATE refresh_jobs
       SET attempt = attempt + 1, status = ?, last_error = ?, updated_at = ?
       WHERE id = ?`,
      [input.status, input.error ?? null, this.now(), input.jobId],
    );

    const job = await first<RefreshJob>(this.db, "SELECT * FROM refresh_jobs WHERE id = ?", [input.jobId]);
    if (!job) throw notFound("Refresh job", { jobId: input.jobId });
    return job;
  }

  async recordReceipt(input: {
    tenantId: string;
    feedId?: string | null;
    itemId?: string | null;
    refreshRunId?: string | null;
    receiptType: JobReceipt["receipt_type"];
    status: JobReceipt["status"];
    body: unknown;
    signatureFragment?: string | null;
    id?: string;
  }): Promise<JobReceipt> {
    const id = input.id ?? this.idFactory("receipt");
    const now = this.now();

    await run(
      this.db,
      `INSERT INTO job_receipts (
        id, tenant_id, feed_id, item_id, refresh_run_id, receipt_type, status,
        body_json, signature_fragment, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        input.tenantId,
        input.feedId ?? null,
        input.itemId ?? null,
        input.refreshRunId ?? null,
        input.receiptType,
        input.status,
        encodeJson(input.body),
        input.signatureFragment ?? null,
        now,
      ],
    );

    const receipt = await first<JobReceipt>(this.db, "SELECT * FROM job_receipts WHERE id = ?", [id]);
    if (!receipt) throw notFound("Job receipt", { id });
    return receipt;
  }

  async completeRefreshRun(input: {
    runId: string;
    status?: Extract<RefreshRun["status"], "complete" | "failed" | "dead_letter">;
    counts?: { itemsFound?: number; itemsCreated?: number; itemsUpdated?: number };
    error?: string | null;
  }): Promise<RefreshRun> {
    await run(
      this.db,
      `UPDATE refresh_runs
       SET status = ?, items_found = ?, items_created = ?, items_updated = ?,
           error = ?, finished_at = ?
       WHERE id = ?`,
      [
        input.status ?? "complete",
        input.counts?.itemsFound ?? 0,
        input.counts?.itemsCreated ?? 0,
        input.counts?.itemsUpdated ?? 0,
        input.error ?? null,
        this.now(),
        input.runId,
      ],
    );

    const refreshRun = await first<RefreshRun>(this.db, "SELECT * FROM refresh_runs WHERE id = ?", [input.runId]);
    if (!refreshRun) throw notFound("Refresh run", { runId: input.runId });
    return refreshRun;
  }
}

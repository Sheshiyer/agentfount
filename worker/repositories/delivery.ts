import { encodeJson, encodeJsonArray } from "../db/json.ts";
import { limitExceeded, notFound } from "../db/errors.ts";
import { createId, type IdFactory, isoNow } from "../db/id.ts";
import { count, first, run, type Database } from "../db/query.ts";
import type { Webhook, Widget } from "./types.ts";
import { assertFeedBelongsToTenant } from "./tenants.ts";

const MAX_DELIVERY_CONFIGS_PER_FEED = 5;

export class DeliveryRepository {
  private readonly db: Database;
  private readonly idFactory: IdFactory;
  private readonly now: () => string;

  constructor(db: Database, options: { idFactory?: IdFactory; now?: () => string } = {}) {
    this.db = db;
    this.idFactory = options.idFactory ?? createId;
    this.now = options.now ?? isoNow;
  }

  async createWebhook(input: {
    tenantId: string;
    feedId: string;
    endpointUrl: string;
    signingSecretRef: string;
    events: string[];
    id?: string;
  }): Promise<Webhook> {
    await assertFeedBelongsToTenant(this.db, input);
    await this.assertDeliveryConfigLimit(input.feedId);

    const now = this.now();
    const id = input.id ?? this.idFactory("wh");

    await run(
      this.db,
      `INSERT INTO webhooks (
        id, tenant_id, feed_id, endpoint_url, signing_secret_ref, events_json,
        status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, 'active', ?, ?)`,
      [
        id,
        input.tenantId,
        input.feedId,
        input.endpointUrl,
        input.signingSecretRef,
        encodeJsonArray(input.events),
        now,
        now,
      ],
    );

    const webhook = await first<Webhook>(this.db, "SELECT * FROM webhooks WHERE id = ?", [id]);
    if (!webhook) throw notFound("Webhook", { id });
    return webhook;
  }

  async createWidget(input: {
    tenantId: string;
    feedId?: string | null;
    bundleId?: string | null;
    widgetTokenHash: string;
    layout?: Widget["layout"];
    theme?: unknown;
    id?: string;
  }): Promise<Widget> {
    if (input.feedId) {
      await assertFeedBelongsToTenant(this.db, { tenantId: input.tenantId, feedId: input.feedId });
      await this.assertDeliveryConfigLimit(input.feedId);
    }

    const now = this.now();
    const id = input.id ?? this.idFactory("widget");

    await run(
      this.db,
      `INSERT INTO widgets (
        id, tenant_id, feed_id, bundle_id, widget_token_hash, layout, theme_json,
        status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)`,
      [
        id,
        input.tenantId,
        input.feedId ?? null,
        input.bundleId ?? null,
        input.widgetTokenHash,
        input.layout ?? "list",
        encodeJson(input.theme ?? {}),
        now,
        now,
      ],
    );

    const widget = await first<Widget>(this.db, "SELECT * FROM widgets WHERE id = ?", [id]);
    if (!widget) throw notFound("Widget", { id });
    return widget;
  }

  private async assertDeliveryConfigLimit(feedId: string): Promise<void> {
    const [webhooks, widgets] = await Promise.all([
      count(this.db, "SELECT COUNT(*) AS count FROM webhooks WHERE feed_id = ? AND status = 'active'", [feedId]),
      count(this.db, "SELECT COUNT(*) AS count FROM widgets WHERE feed_id = ? AND status = 'active'", [feedId]),
    ]);
    const currentDeliveryConfigs = webhooks + widgets;
    if (currentDeliveryConfigs >= MAX_DELIVERY_CONFIGS_PER_FEED) {
      throw limitExceeded("Feed delivery config limit reached.", {
        feedId,
        maxDeliveryConfigsPerFeed: MAX_DELIVERY_CONFIGS_PER_FEED,
        currentDeliveryConfigs,
      });
    }
  }
}

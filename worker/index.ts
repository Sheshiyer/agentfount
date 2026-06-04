import { DurableObject } from "cloudflare:workers";
import { getQueueSmokePayload, handleQueueBatch } from "./queues/index.ts";

const SERVICE_NAME = "agentfount";

const workerFirstRoutes = [
  "/healthz",
  "/__scheduled",
  "/api/v1/_smoke",
  "/api/v1/_smoke/feed-coordinator",
  "/api/v1/_smoke/queue-jobs",
  "/webhooks/*",
  "/mcp/*",
] as const;

const platformBindings = [
  "ASSETS",
  "DB",
  "CACHE_KV",
  "FEED_BUCKET",
  "VECTORIZE_INDEX",
  "BROWSER",
  "FEED_COORDINATOR",
  "FEED_REFRESH_QUEUE",
  "ITEM_ENRICHMENT_QUEUE",
  "EMBEDDING_QUEUE",
  "SNAPSHOT_REBUILD_QUEUE",
  "WEBHOOK_DELIVERY_QUEUE",
] as const satisfies readonly (keyof Env)[];

const publicVars = [
  "ENVIRONMENT",
  "APP_BASE_URL",
  "PUBLIC_FEED_BASE_URL",
  "CLERK_JWT_AUDIENCE",
  "DEFAULT_EMBEDDING_MODEL",
  "NIM_BASE_URL",
] as const satisfies readonly (keyof Env)[];

type SmokePayload = {
  ok: true;
  service: typeof SERVICE_NAME;
  environment: Env["ENVIRONMENT"];
  timestamp: string;
  routes: readonly string[];
  vars: Record<(typeof publicVars)[number], string>;
  bindings: Array<{ binding: (typeof platformBindings)[number]; configured: boolean }>;
};

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "no-store");

  return new Response(JSON.stringify(body, null, 2), {
    ...init,
    headers,
  });
}

function notImplemented(pathname: string): Response {
  return jsonResponse(
    {
      ok: false,
      error: {
        code: "not_implemented",
        message: "This AgentFount route is reserved by the AF-006 Worker foundation.",
      },
      path: pathname,
    },
    { status: 404 },
  );
}

function getSmokePayload(env: Env): SmokePayload {
  return {
    ok: true,
    service: SERVICE_NAME,
    environment: env.ENVIRONMENT,
    timestamp: new Date().toISOString(),
    routes: workerFirstRoutes,
    vars: Object.fromEntries(publicVars.map((key) => [key, String(env[key])])) as SmokePayload["vars"],
    bindings: platformBindings.map((binding) => ({
      binding,
      configured: Boolean(env[binding]),
    })),
  };
}

function logEvent(event: string, details: Record<string, unknown>): Promise<void> {
  console.log(
    JSON.stringify({
      level: "info",
      service: SERVICE_NAME,
      event,
      ...details,
    }),
  );

  return Promise.resolve();
}

function recordScheduledTick(cron: string, scheduledTime: number, env: Env, ctx: ExecutionContext): void {
  ctx.waitUntil(
    logEvent("scheduled_tick", {
      cron,
      scheduledTime,
      environment: env.ENVIRONMENT,
    }),
  );
}

async function routeRequest(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const url = new URL(request.url);

  if (url.pathname === "/healthz") {
    return jsonResponse({
      ok: true,
      service: SERVICE_NAME,
      environment: env.ENVIRONMENT,
      timestamp: new Date().toISOString(),
    });
  }

  if (url.pathname === "/__scheduled") {
    const cron = url.searchParams.get("cron") ?? "manual";
    const scheduledTime = Date.now();
    recordScheduledTick(cron, scheduledTime, env, ctx);

    return jsonResponse({
      ok: true,
      service: SERVICE_NAME,
      environment: env.ENVIRONMENT,
      scheduled: true,
      cron,
      scheduledTime,
    });
  }

  if (url.pathname === "/api/v1/_smoke") {
    return jsonResponse(getSmokePayload(env));
  }

  if (url.pathname === "/api/v1/_smoke/feed-coordinator") {
    const id = env.FEED_COORDINATOR.idFromName("af-006-smoke");
    const stub = env.FEED_COORDINATOR.get(id);
    const objectUrl = new URL("/__do/feed-coordinator/af-006-smoke", request.url);

    return stub.fetch(new Request(objectUrl, { method: "GET" }));
  }

  if (url.pathname === "/api/v1/_smoke/queue-jobs") {
    return jsonResponse(getQueueSmokePayload());
  }

  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/webhooks/") || url.pathname.startsWith("/mcp/")) {
    return notImplemented(url.pathname);
  }

  ctx.waitUntil(
    logEvent("asset_fallback", {
      pathname: url.pathname,
      method: request.method,
    }),
  );

  return env.ASSETS.fetch(request);
}

export class FeedCoordinator extends DurableObject<Env> {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    return jsonResponse({
      ok: true,
      service: SERVICE_NAME,
      durableObject: "FeedCoordinator",
      environment: this.env.ENVIRONMENT,
      path: url.pathname,
      purpose: "per-feed coordination placeholder for AF-006",
    });
  }
}

export default {
  async fetch(request, env, ctx): Promise<Response> {
    try {
      return await routeRequest(request, env, ctx);
    } catch (error) {
      console.error(
        JSON.stringify({
          level: "error",
          service: SERVICE_NAME,
          event: "request_failed",
          message: error instanceof Error ? error.message : "unknown error",
        }),
      );

      return jsonResponse(
        {
          ok: false,
          error: {
            code: "internal_error",
            message: "AgentFount Worker request failed.",
          },
        },
        { status: 500 },
      );
    }
  },
  scheduled(controller, env, ctx): void {
    recordScheduledTick(controller.cron, controller.scheduledTime, env, ctx);
  },
  queue(batch, env, ctx): void {
    ctx.waitUntil(
      handleQueueBatch(batch, env).then((result) =>
        logEvent("queue_batch_processed", {
          queue: batch.queue,
          messageCount: batch.messages.length,
          environment: env.ENVIRONMENT,
          result,
        }),
      ),
    );
  },
} satisfies ExportedHandler<Env, unknown>;

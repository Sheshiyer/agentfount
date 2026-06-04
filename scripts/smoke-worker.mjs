import { spawn } from "node:child_process";

const host = "127.0.0.1";
const port = process.env.AGENTFOUNT_SMOKE_PORT ?? "8787";
const origin = `http://${host}:${port}`;
const timeoutMs = 45_000;

const server = spawn("npx", ["vite", "--host", host, "--port", port, "--strictPort"], {
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, FORCE_COLOR: "0" },
});

let output = "";
let stopped = false;

server.stdout.on("data", (chunk) => {
  output += chunk.toString();
});

server.stderr.on("data", (chunk) => {
  output += chunk.toString();
});

function stopServer() {
  if (!stopped) {
    stopped = true;
    server.kill("SIGTERM");
  }
}

async function waitForRoute(path) {
  const startedAt = Date.now();
  let lastError;

  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(`${origin}${path}`);
      if (response.ok) {
        return response;
      }
      lastError = new Error(`${path} returned ${response.status}`);
    } catch (error) {
      lastError = error;
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  throw lastError ?? new Error(`Timed out waiting for ${path}`);
}

try {
  const health = await waitForRoute("/healthz");
  const smoke = await waitForRoute("/api/v1/_smoke");
  const durableObject = await waitForRoute("/api/v1/_smoke/feed-coordinator");
  const queueJobs = await waitForRoute("/api/v1/_smoke/queue-jobs");
  const appShell = await waitForRoute("/");

  const healthJson = await health.json();
  const smokeJson = await smoke.json();
  const durableObjectJson = await durableObject.json();
  const queueJobsJson = await queueJobs.json();
  const appHtml = await appShell.text();

  if (healthJson.ok !== true || smokeJson.ok !== true || durableObjectJson.ok !== true || queueJobsJson.ok !== true) {
    throw new Error("Smoke JSON did not return ok=true");
  }

  if (!appHtml.includes("AgentFount")) {
    throw new Error("SPA shell did not contain AgentFount");
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        origin,
        checked: ["/healthz", "/api/v1/_smoke", "/api/v1/_smoke/feed-coordinator", "/api/v1/_smoke/queue-jobs", "/"],
      },
      null,
      2,
    ),
  );
} catch (error) {
  console.error(output);
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  stopServer();
}

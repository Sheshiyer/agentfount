import { motion } from "framer-motion";
import type { FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  Code2,
  KeyRound,
  Link2,
  LockKeyhole,
  Radio,
  Rss,
  ShieldCheck,
  Webhook,
} from "lucide-react";

const media = {
  hero: "/brand/hero-atmosphere.png",
  topology: "/brand/contract-topology.png",
  receipts: "/brand/receipt-ledger.png",
  delivery: "/brand/agent-delivery-loop.png",
};

const sources = [
  { name: "NVIDIA Technical Blog", url: "developer.nvidia.com/blog", score: "96%" },
  { name: "SemiAnalysis", url: "semianalysis.com/feed", score: "92%" },
  { name: "ServeTheHome", url: "servethehome.com/feed", score: "88%" },
];

const endpoints: Array<{ label: string; path: string; note: string; icon: LucideIcon }> = [
  { label: "RSS", path: "/f/gpu-infra/rss.xml", note: "public feed", icon: Rss },
  { label: "JSON", path: "/f/gpu-infra/feed.json", note: "normalized items", icon: Braces },
  { label: "NDJSON", path: "/f/gpu-infra/events.ndjson", note: "replay cursor", icon: Code2 },
  { label: "Webhook", path: "/webhooks/signed", note: "signed delivery", icon: Webhook },
  { label: "MCP", path: "/mcp/resources", note: "agent resources", icon: Radio },
];

const moat = [
  {
    label: "AI scaffold",
    title: "Topic to feed contract",
    copy: "Describe the monitoring job. AgentFount proposes sources, semantic include/exclude rules, cadence, and outputs before any refresh job runs.",
  },
  {
    label: "Semantic memory",
    title: "Embedding-driven relevance",
    copy: "Normalized items are embedded for semantic dedupe, topic matching, and agent retrieval instead of brittle keyword-only filtering.",
  },
  {
    label: "Delivery receipts",
    title: "Proof for every update",
    copy: "Every item keeps source URL, fetch time, extraction method, transform steps, signature state, and replay context.",
  },
];

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
}

function AgentMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" className="h-full w-full" fill="none">
        <circle cx="24" cy="7" r="4" stroke="currentColor" strokeWidth="2.4" />
        <path d="M24 12v26" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 18c-7 3-11 8-12 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 18c7 3 11 8 12 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 25c-4 2-6 5-7 10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 25c4 2 6 5 7 10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="12" cy="38" r="2.8" fill="currentColor" />
        <circle cx="17" cy="40" r="2.8" fill="currentColor" />
        <circle cx="24" cy="41" r="2.8" fill="currentColor" />
        <circle cx="31" cy="40" r="2.8" fill="currentColor" />
        <circle cx="36" cy="38" r="2.8" fill="currentColor" />
      </svg>
    </span>
  );
}

function Label({ children }: { children: string }) {
  return <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">{children}</p>;
}

function StatusPill({ children, tone = "signal" }: { children: string; tone?: "signal" | "receipt" | "plain" }) {
  const toneClass =
    tone === "receipt"
      ? "border-amber-500/35 bg-amber-500/10 text-amber-200"
      : tone === "signal"
        ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
        : "border-slate-500/25 bg-slate-900/65 text-slate-300";

  return (
    <span className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${toneClass}`}>
      {children}
    </span>
  );
}

function EndpointRow({ endpoint }: { endpoint: (typeof endpoints)[number] }) {
  const Icon = endpoint.icon;

  return (
    <div className="grid grid-cols-[36px_1fr] gap-3 border-t border-slate-700/50 py-4 first:border-t-0">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
        <Icon size={18} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-100">{endpoint.label}</p>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 sm:block">{endpoint.note}</p>
        </div>
        <p className="mt-1 truncate font-mono text-xs text-cyan-200/80">{endpoint.path}</p>
      </div>
    </div>
  );
}

function BuilderPanel() {
  return (
    <form onSubmit={handleSubmit} className="liquid-glass rounded-[18px] p-5 sm:p-6" id="builder">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <Label>AI Topic Feed Builder</Label>
          <h2 className="mt-2 text-xl font-medium text-slate-50">Draft a feed contract</h2>
        </div>
        <StatusPill>No account yet</StatusPill>
      </div>

      <label className="mt-5 block">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">Topic or monitoring job</span>
        <textarea
          className="mt-2 min-h-28 w-full resize-none rounded-xl border border-slate-700/70 bg-slate-950/75 p-4 text-[15px] leading-6 text-slate-100 outline-none transition focus:border-cyan-300/60 focus:shadow-[0_0_32px_rgba(34,211,238,0.12)]"
          defaultValue="GPU infrastructure watchlist: accelerators, inference servers, CUDA, HBM, cluster networking."
        />
      </label>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-700/60 bg-slate-950/55 p-4">
          <Label>Purpose</Label>
          <p className="mt-2 text-sm text-slate-100">Agent monitoring</p>
        </div>
        <div className="rounded-xl border border-slate-700/60 bg-slate-950/55 p-4">
          <Label>Cadence</Label>
          <p className="mt-2 text-sm text-slate-100">Every 15 min</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-slate-700/50 pt-5">
        {sources.map((source) => (
          <div className="grid grid-cols-[1fr_auto] gap-4" key={source.name}>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-100">{source.name}</p>
              <p className="truncate font-mono text-xs text-slate-500">{source.url}</p>
            </div>
            <span className="font-mono text-xs text-cyan-200">{source.score}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-cyan-300/60 bg-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          type="submit"
        >
          Draft feed contract
          <ArrowRight size={17} aria-hidden="true" />
        </button>
        <a
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-600/60 bg-slate-900/70 px-4 text-sm font-medium text-slate-200 transition hover:border-slate-400/70"
          href="#delivery"
        >
          View delivery outputs
        </a>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-400">
        Drafts stay local until invite activation. No external refresh jobs run before approval.
      </p>
    </form>
  );
}

function HeroMedia() {
  return (
    <div className="relative min-h-[220px] overflow-hidden rounded-[18px] border border-slate-700/50 bg-slate-950 shadow-[0_28px_90px_rgba(0,0,0,0.42)] md:min-h-[260px] lg:min-h-[560px]">
      <img className="absolute inset-0 h-full w-full object-cover object-center" src={media.hero} alt="Source streams converging into a signed AgentFount feed contract and delivery endpoints." />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050812] via-[#050812]/12 to-transparent" />
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3 sm:left-6 sm:right-6 sm:top-6">
        <StatusPill>Source grid online</StatusPill>
        <StatusPill tone="receipt">Receipt pending</StatusPill>
      </div>
      <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-slate-600/50 bg-slate-950/82 p-4 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:w-[360px] sm:p-5">
        <div className="flex items-center gap-3">
          <AgentMark className="h-9 w-9 text-cyan-300" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Feed Contract</p>
            <p className="text-sm font-medium text-slate-100">GPU Infra Watchlist</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-slate-700/60 bg-slate-900/70 p-2">
            <p className="font-mono text-lg text-slate-50">5</p>
            <p className="font-mono text-[10px] uppercase text-slate-500">sources</p>
          </div>
          <div className="rounded-lg border border-slate-700/60 bg-slate-900/70 p-2">
            <p className="font-mono text-lg text-cyan-200">92%</p>
            <p className="font-mono text-[10px] uppercase text-slate-500">fit</p>
          </div>
          <div className="rounded-lg border border-slate-700/60 bg-slate-900/70 p-2">
            <p className="font-mono text-lg text-amber-200">v1</p>
            <p className="font-mono text-[10px] uppercase text-slate-500">signed</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Topbar() {
  return (
    <header className="relative z-20 px-5 pt-5 sm:px-8 lg:px-16">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-[18px] border border-slate-700/50 bg-slate-950/78 px-4 py-3 backdrop-blur-md sm:px-5">
        <a className="flex items-center gap-3" href="#" aria-label="AgentFount home">
          <AgentMark className="h-8 w-8 text-cyan-300" />
          <div>
            <p className="text-base font-semibold leading-none text-slate-50">AgentFount</p>
            <p className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 sm:block">agentfount.space</p>
          </div>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          <a className="text-sm text-slate-400 transition hover:text-slate-100" href="#contracts">
            Contracts
          </a>
          <a className="text-sm text-slate-400 transition hover:text-slate-100" href="#receipts">
            Receipts
          </a>
          <a className="text-sm text-slate-400 transition hover:text-slate-100" href="#delivery">
            Delivery
          </a>
        </div>
        <a
          className="inline-flex min-h-10 items-center justify-center rounded-lg border border-cyan-300/50 bg-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          href="#invite"
        >
          Request invite
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-5 sm:px-8 lg:px-16">
      <div className="source-grid absolute inset-0 opacity-45" />
      <div className="absolute inset-x-0 top-0 h-px bg-cyan-300/30" />
      <Topbar />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-220px)] max-w-7xl items-center gap-7 py-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <StatusPill>Public beta · invite only</StatusPill>
          <h1 className="mt-6 max-w-3xl text-5xl font-medium leading-[0.96] text-slate-50 sm:text-6xl lg:text-8xl">
            AgentFount
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-8 text-slate-300 sm:text-2xl sm:leading-9">
            Turn websites, native RSS, and semantic topics into feed contracts agents can trust.
          </p>
          <p className="mt-4 hidden max-w-2xl text-[15px] leading-7 text-slate-400 sm:block">
            AI-assisted scaffolding, embedding-driven filtering, signed provenance, and stable RSS, JSON, NDJSON, webhook, and MCP delivery outputs from one beta workspace.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 max-w-2xl rounded-xl border border-slate-700/60 bg-slate-950/75 p-2 backdrop-blur">
            <div className="flex gap-2">
              <input
                className="min-h-12 min-w-0 flex-1 rounded-lg bg-transparent px-4 text-sm text-slate-100 outline-none placeholder:text-slate-500"
                placeholder="Describe a topic or paste a source URL"
                type="text"
              />
              <button
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-cyan-300/60 bg-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
                type="submit"
              >
                Draft <span className="hidden sm:inline">contract</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </form>

          <div className="mt-7 hidden grid-cols-3 gap-3 sm:grid">
            {[
              ["10", "feeds"],
              ["15m", "refresh"],
              ["5", "outputs"],
            ].map(([value, label]) => (
              <div className="border-l border-cyan-300/35 pl-4" key={label}>
                <p className="font-mono text-2xl font-medium text-slate-50">{value}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.08 }}>
          <HeroMedia />
        </motion.div>
      </div>
    </section>
  );
}

function ScaffoldBuilder() {
  return (
    <section className="px-5 pb-20 pt-8 sm:px-8 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div className="pt-2">
          <Label>Visitor topic to invite</Label>
          <h2 className="mt-4 max-w-2xl text-4xl font-medium leading-tight text-slate-50 sm:text-5xl">
            Start with the monitoring job. Approve the contract later.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-400">
            This is the first beta flow: draft a topic feed, inspect proposed sources and semantic rules, then activate with an invite code and Clerk account only when the contract is ready.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="border-l border-cyan-300/35 pl-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300">approval boundary</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">No external refresh jobs run until the draft is approved.</p>
            </div>
            <div className="border-l border-amber-400/35 pl-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-200">invite gate</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">Beta access is individual, invite-only, and billing-free.</p>
            </div>
          </div>
        </div>
        <BuilderPanel />
      </div>
    </section>
  );
}

function ContractTopology() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-16" id="contracts">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.76fr_1.24fr] lg:items-end">
          <div>
            <Label>Source to contract topology</Label>
            <h2 className="mt-4 max-w-2xl text-4xl font-medium leading-tight text-slate-50 sm:text-5xl">
              Not another reader. A normalized delivery contract.
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-slate-400">
              AgentFount starts where rss.app stops: source discovery and feed rendering are only the first step. The moat is the contract layer: schema, receipts, semantic rules, replay cursors, and output profiles.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {moat.map((item) => (
              <article className="border-t border-slate-700/60 pt-5" key={item.title}>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">{item.label}</p>
                <h3 className="mt-3 text-lg font-medium text-slate-50">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-[18px] border border-slate-700/50 bg-slate-950">
          <img className="w-full" src={media.topology} alt="AgentFount topology showing sources, feed contracts, semantic memory, and output endpoints." />
        </div>
      </div>
    </section>
  );
}

function Receipts() {
  return (
    <section className="bg-slate-950/65 px-5 py-20 sm:px-8 lg:px-16" id="receipts">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <div className="overflow-hidden rounded-[18px] border border-slate-700/50 bg-[#050812]">
          <img className="w-full" src={media.receipts} alt="AgentFount provenance receipt ledger with source verification and signed delivery rows." />
        </div>
        <div>
          <Label>Receipts and provenance</Label>
          <h2 className="mt-4 text-4xl font-medium leading-tight text-slate-50 sm:text-5xl">
            Every update carries proof.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-400">
            Agents need context, not loose posts. Receipts track where each item came from, how it was extracted, what changed, which delivery profile emitted it, and whether the output is replayable.
          </p>
          <div className="mt-8 space-y-4">
            {[
              ["Source verified", "Canonical URL, fetch timestamp, extraction method, and source health."],
              ["Signature valid", "Receipt hash and delivery metadata for trusted downstream consumption."],
              ["Replay ready", "NDJSON cursors let agents resume without missing or duplicating events."],
            ].map(([title, copy]) => (
              <div className="grid grid-cols-[36px_1fr] gap-4 border-t border-slate-700/50 pt-4" key={title}>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-400/10 text-amber-200">
                  <ShieldCheck size={18} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-medium text-slate-50">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Delivery() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-16" id="delivery">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Label>Agent delivery loop</Label>
          <h2 className="mt-4 text-4xl font-medium leading-tight text-slate-50 sm:text-5xl">
            One feed. Multiple consumption contracts.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-400">
            Publish public feeds by slug, protect private reads with tokens, and send agents to the format they actually need: RSS for compatibility, JSON for apps, NDJSON for replay, signed webhooks for push, and MCP resources for agent workflows.
          </p>

          <div className="mt-8 rounded-[18px] border border-slate-700/50 bg-slate-950/72 p-5">
            {endpoints.map((endpoint) => (
              <EndpointRow endpoint={endpoint} key={endpoint.label} />
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-[18px] border border-slate-700/50 bg-slate-950">
          <img className="w-full" src={media.delivery} alt="AgentFount agent delivery loop with source nodes, signed feed contract, semantic memory, endpoint routes, and agent systems." />
        </div>
      </div>
    </section>
  );
}

function Invite() {
  return (
    <section className="px-5 pb-24 pt-10 sm:px-8 lg:px-16" id="invite">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[18px] border border-cyan-300/25 bg-cyan-300/[0.04] p-6 sm:p-8 lg:grid-cols-[1fr_420px] lg:p-10">
        <div>
          <Label>Invite beta</Label>
          <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-tight text-slate-50 sm:text-5xl">
            Activate a draft only after the contract looks right.
          </h2>
          <p className="mt-5 max-w-3xl text-[15px] leading-7 text-slate-400">
            Beta accounts are individual, invite-code gated, and billing-free. The first production build will connect Clerk auth, Cloudflare queues, D1, R2/KV delivery cache, Vectorize, and NVIDIA NIM inference behind this landing flow.
          </p>
        </div>
        <div className="liquid-glass rounded-[18px] p-5">
          <div className="flex items-center justify-between gap-4">
            <StatusPill tone="receipt">Invite required</StatusPill>
            <KeyRound size={20} className="text-amber-200" aria-hidden="true" />
          </div>
          <div className="mt-5 rounded-xl border border-slate-700/60 bg-slate-950/75 p-4">
            <Label>Invite code</Label>
            <p className="mt-2 font-mono text-lg text-slate-100">AGENT-FOUNT-9QK8</p>
          </div>
          <button className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-cyan-300/60 bg-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
            Continue with Clerk
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <div className="mt-5 space-y-3 text-sm text-slate-400">
            <p className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-300" aria-hidden="true" /> No beta billing
            </p>
            <p className="flex items-center gap-2">
              <LockKeyhole size={16} className="text-cyan-300" aria-hidden="true" /> Private feeds use read tokens
            </p>
            <p className="flex items-center gap-2">
              <Link2 size={16} className="text-cyan-300" aria-hidden="true" /> Public feeds publish by slug
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050812] text-slate-50">
      <Hero />
      <ScaffoldBuilder />
      <ContractTopology />
      <Receipts />
      <Delivery />
      <Invite />
      <footer className="border-t border-slate-800 px-5 py-8 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <AgentMark className="h-7 w-7 text-cyan-300" />
            <span className="font-medium text-slate-300">AgentFount</span>
          </div>
          <div className="flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span>RSS</span>
            <span>JSON</span>
            <span>NDJSON</span>
            <span>Webhook</span>
            <span>MCP beta</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

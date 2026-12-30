"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gauge,
  ScrollText,
  Fingerprint,
  Activity,
  Siren,
  UserCheck,
  FileSearch,
  Plug,
  Play,
  Pause,
  Check,
  X,
  RotateCcw,
  Ban,
  Search,
  Download,
  ShieldCheck,
  Lock,
  type LucideIcon,
} from "lucide-react";
import { screens } from "@/content/screens";

const iconMap: Record<string, LucideIcon> = {
  gauge: Gauge,
  scroll: ScrollText,
  fingerprint: Fingerprint,
  activity: Activity,
  siren: Siren,
  "user-check": UserCheck,
  "file-search": FileSearch,
  plug: Plug,
};

/** deterministic pseudo-random 0..1 from a seed — stable demo data, no hydration surprises */
function rand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function mmss(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const FEED_POOL: { label: string; kind: string; color: string }[] = [
  { label: "Lease issued · reports/* read · 15m", kind: "GRANT", color: "#34d399" },
  { label: "Action denied · DELETE secrets/prod-keys", kind: "DENY", color: "#fb7185" },
  { label: "Approval requested · payments/settlement $12,500", kind: "APPROVAL", color: "#38bdf8" },
  { label: "Scope narrowed · task drift detected", kind: "CONSTRAIN", color: "#fbbf24" },
  { label: "Lease renewed · policy v3.2.1", kind: "RENEW", color: "#a78bfa" },
  { label: "Revoke propagating · 3 connectors", kind: "REVOKE", color: "#f472b6" },
  { label: "Identity verified · payments-processor v1.4.2", kind: "IDENTITY", color: "#67e8f9" },
  { label: "Out-of-scope action blocked before execution", kind: "BLOCK", color: "#fb7185" },
];

function CommandCenter({ sec }: { sec: number }) {
  const bucket = Math.floor(sec / 3);
  const blocked = 128 + Math.floor(sec / 8);
  const feed = Array.from({ length: 5 }, (_, k) => FEED_POOL[(bucket - k + FEED_POOL.length * 10) % FEED_POOL.length]);
  const kpis = [
    { label: "Active Agents", value: 42 + (bucket % 3) },
    { label: "Running Tasks", value: 18 + (bucket % 4) },
    { label: "High-Risk Sessions", value: 3 },
    { label: "Blocked Actions", value: blocked },
    { label: "Active Leases", value: 31 + (bucket % 2) },
    { label: "Revoke Propagation", value: "2 in flight" },
  ];
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl bg-navy-850 p-3.5 ring-1 ring-white/5">
            <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">{k.label}</p>
            <p className="mt-1 text-xl font-bold text-slate-50 tabular-nums">{k.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-xl bg-navy-850 p-4 ring-1 ring-white/5">
          <p className="field-label mb-3">Decision activity</p>
          <div className="flex h-24 items-end gap-1.5" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-cyan-glow/50 to-violet-glow/70"
                animate={{ height: `${28 + rand(i * 7 + bucket * 3) * 68}%` }}
                transition={{ duration: 0.6 }}
              />
            ))}
          </div>
          <p className="mt-3 text-[11px] text-slate-400">Seeded demo series — updates every few seconds.</p>
        </div>
        <div className="rounded-xl bg-navy-850 p-4 ring-1 ring-white/5">
          <p className="field-label mb-3">Event feed</p>
          <ul className="space-y-2" aria-label="Simulated event feed">
            {feed.map((e, i) => (
              <motion.li
                key={`${bucket}-${i}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2.5 text-xs"
              >
                <span className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold" style={{ color: e.color, background: `${e.color}1a` }}>
                  {e.kind}
                </span>
                <span className="flex-1 truncate text-slate-300">{e.label}</span>
                <span className="font-mono text-[10px] text-slate-500">T+{sec - i * 3}s</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const POLICIES = [
  { name: "payments.read-only", scope: "payments/* · read", version: "v3", status: "Published" },
  { name: "secrets.break-glass", scope: "secrets/* · read", version: "v7", status: "Approval required" },
  { name: "reports.export", scope: "reports/* · read/export", version: "v2", status: "Published" },
];

function PolicyStudio() {
  const [result, setResult] = useState<string | null>(null);
  return (
    <div>
      <ul className="space-y-2">
        {POLICIES.map((p) => (
          <li key={p.name} className="flex flex-wrap items-center gap-3 rounded-xl bg-navy-850 px-4 py-3 ring-1 ring-white/5">
            <span className="font-mono text-sm font-semibold text-slate-100">{p.name}</span>
            <span className="text-xs text-slate-400">{p.scope}</span>
            <span className="ml-auto font-mono text-xs text-slate-400">{p.version}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${p.status === "Published" ? "bg-mint/15 text-mint" : "bg-amber/15 text-amber"}`}>
              {p.status}
            </span>
          </li>
        ))}
      </ul>
      <button
        onClick={() => setResult("Simulation: ALLOW_WITH_CONSTRAINTS — read-only lease ≤ 15m (policy v3.2.1). Publishing is a separate, governed step.")}
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-glow to-violet-glow px-4 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
      >
        <Play className="h-4 w-4" aria-hidden="true" /> Simulate policy
      </button>
      {result && (
        <p className="mt-3 rounded-lg border border-cyan-glow/30 bg-cyan-glow/5 px-4 py-3 text-sm text-cyan-100" role="status">
          {result}
        </p>
      )}
    </div>
  );
}

function AgentProfile({ sec }: { sec: number }) {
  const left = 840 - (sec % 840);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl bg-navy-850 p-4 ring-1 ring-white/5">
        <p className="field-label">Identity</p>
        <dl className="mt-3 space-y-2 text-sm">
          {[["Agent", "payments-processor"], ["Owner", "team / payments"], ["Version", "v1.4.2 · runtime py3.12"], ["Environment", "staging"], ["Status", "Active — attested"]].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="text-slate-400">{k}</dt>
              <dd className="text-right font-medium text-slate-200">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 border-t border-navy-700/70 pt-3">
          <div className="flex justify-between text-xs"><span className="text-slate-400">Trust score</span><span className="font-bold text-mint">82 / 100</span></div>
          <div className="mt-1.5 h-2 rounded-full bg-navy-700"><div className="h-full w-[82%] rounded-full bg-mint" /></div>
          <p className="mt-1.5 text-[11px] text-slate-400">Evidence-backed · verified 2m ago (demo)</p>
        </div>
      </div>
      <div className="rounded-xl bg-navy-850 p-4 ring-1 ring-white/5">
        <div className="flex items-baseline justify-between">
          <p className="field-label">Active lease</p>
          <span className="font-mono text-lg font-bold text-cyan-glow tabular-nums" aria-label={`Lease expires in ${mmss(left)}`}>{mmss(left)}</span>
        </div>
        <div className="mt-4 space-y-3">
          <div>
            <div className="flex justify-between text-xs"><span className="text-slate-400">Requested scope</span><span className="text-slate-300">90%</span></div>
            <div className="mt-1 h-2 rounded-full bg-navy-700"><div className="h-full w-[90%] rounded-full bg-rose/70" /></div>
          </div>
          <div>
            <div className="flex justify-between text-xs"><span className="text-slate-400">Granted scope (policy v3.2.1)</span><span className="text-slate-300">45%</span></div>
            <div className="mt-1 h-2 rounded-full bg-navy-700"><div className="h-full w-[45%] rounded-full bg-mint" /></div>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-400">Least-privilege grant: reads bounded to `reports/*`. Write and delete were requested — not granted.</p>
      </div>
    </div>
  );
}

const RUNTIME_STAGES = ["Authorized", "Execute", "Monitor", "Adapt", "Revoke / Close"];
const PERM_ROWS = [
  { action: "GET", resource: "reports/annual-2026", decision: "Allowed", color: "#34d399" },
  { action: "POST", resource: "payments/settlement", decision: "Approval", color: "#38bdf8" },
  { action: "DELETE", resource: "secrets/prod-keys", decision: "Denied", color: "#fb7185" },
  { action: "GET", resource: "reports/q3-summary", decision: "Allowed", color: "#34d399" },
];

function RuntimeMonitor({ sec }: { sec: number }) {
  const stage = Math.floor(sec / 4) % RUNTIME_STAGES.length;
  const shown = 2 + (Math.floor(sec / 4) % 3);
  return (
    <div>
      <ol className="flex flex-wrap items-center gap-2" aria-label="Task timeline">
        {RUNTIME_STAGES.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span
              aria-current={i === stage ? "step" : undefined}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${i === stage ? "bg-cyan-glow/15 text-cyan-glow ring-cyan-glow/50" : i < stage ? "bg-navy-700 text-slate-300 ring-white/10" : "bg-navy-850 text-slate-400 ring-white/5"}`}
            >
              {i < stage ? "✓ " : ""}{s}
            </span>
            {i < RUNTIME_STAGES.length - 1 && <span className="h-px w-4 bg-navy-600" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="mt-4 overflow-x-auto rounded-xl bg-navy-850 ring-1 ring-white/5">
        <table className="w-full min-w-[520px] text-left text-xs">
          <thead>
            <tr className="border-b border-navy-700/70 text-slate-400">
              <th className="px-4 py-2.5 font-semibold">Action</th><th className="px-4 py-2.5 font-semibold">Resource</th><th className="px-4 py-2.5 font-semibold">Decision</th><th className="px-4 py-2.5 font-semibold">Constraint</th>
            </tr>
          </thead>
          <tbody>
            {PERM_ROWS.slice(0, shown).map((r) => (
              <tr key={r.action + r.resource} className="border-b border-navy-700/40 last:border-0">
                <td className="px-4 py-2.5 font-mono text-cyan-glow">{r.action}</td>
                <td className="px-4 py-2.5 font-mono text-slate-300">{r.resource}</td>
                <td className="px-4 py-2.5 font-semibold" style={{ color: r.color }}>{r.decision}</td>
                <td className="px-4 py-2.5 text-slate-400">{r.decision === "Denied" ? "blocked before execution" : "policy v3.2.1"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[11px] text-slate-400">Blocked-before-execution is distinguished from already-completed actions. Lease TTL and policy version shown per row in the full console.</p>
    </div>
  );
}

function IncidentCenter() {
  const [step, setStep] = useState(-1); // -1 idle, 0 accepted, 1 propagating, 2 confirmed
  useEffect(() => {
    if (step < 0 || step >= 2) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), step === 0 ? 900 : 1600);
    return () => window.clearTimeout(t);
  }, [step]);
  const steps = ["Accepted", "Propagating to connectors", "Confirmed"];
  return (
    <div className="rounded-xl bg-navy-850 p-4 ring-1 ring-white/5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded bg-rose/15 px-2.5 py-1 text-xs font-bold text-rose">CRITICAL</span>
        <p className="text-sm text-slate-200"><span className="font-semibold">Scope-creep attempt</span> · agent <span className="font-mono">payments-processor</span></p>
        <span className="ml-auto font-mono text-[11px] text-slate-400">corr ev-8e4a-demo</span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-400">
        Trigger: task drift beyond envelope · Impacted: 1 agent, 1 task, `payments/*` · Containment: lease suspended pending review.
      </p>
      <ol className="mt-4 space-y-2" aria-live="polite">
        {steps.map((label, i) => (
          <li key={label} className={`flex items-center gap-2.5 text-sm ${step >= i && step >= 0 ? "text-slate-200" : "text-slate-500"}`}>
            <span className={`grid h-6 w-6 place-items-center rounded-full ring-1 ${step >= i && step >= 0 ? "bg-mint/15 text-mint ring-mint/40" : "bg-navy-800 text-slate-500 ring-white/10"}`} aria-hidden="true">
              {step > i || (step === 2 && i === 2) ? <Check className="h-3.5 w-3.5" /> : <span className="text-[10px] font-bold">{i + 1}</span>}
            </span>
            {label}
            {i === 2 && step === 2 && <span className="text-xs text-slate-400">— residual access: unknown until each connector confirms</span>}
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        {step < 0 && (
          <button onClick={() => setStep(0)} className="inline-flex items-center gap-2 rounded-lg bg-rose px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose">
            <Ban className="h-4 w-4" aria-hidden="true" /> Revoke lease (exact scope shown above)
          </button>
        )}
        {step >= 0 && (
          <button onClick={() => setStep(-1)} className="inline-flex items-center gap-2 rounded-lg border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset demo
          </button>
        )}
      </div>
    </div>
  );
}

function ApprovalInbox() {
  const [amount, setAmount] = useState(12500);
  const [status, setStatus] = useState<"pending" | "approved" | "denied" | "changed">("pending");
  const btn = "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-transform enabled:hover:scale-[1.03] disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow";
  return (
    <div className="rounded-xl bg-navy-850 p-4 ring-1 ring-white/5">
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-slate-200">
          <span className="font-mono font-semibold text-cyan-glow">POST</span>{" "}
          <span className="font-mono">payments/settlement</span>
        </p>
        <span className="ml-auto rounded-full bg-amber/15 px-2.5 py-1 text-[11px] font-bold text-amber">DUAL APPROVAL</span>
      </div>
      <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
        <div><dt className="field-label">Payload</dt><dd className="mt-1 font-mono text-slate-200">amount: ${amount.toLocaleString()} · USD</dd></div>
        <div><dt className="field-label">Policy basis</dt><dd className="mt-1 text-slate-200">payments.settlement v3 · high risk</dd></div>
        <div><dt className="field-label">Lease if approved</dt><dd className="mt-1 text-slate-200">01:00:00 · exact payload bound</dd></div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-2" aria-live="polite">
        <button disabled={status === "approved"} onClick={() => setStatus("approved")} className={`${btn} bg-mint text-navy-950`}><Check className="h-4 w-4" aria-hidden="true" /> Approve exact request</button>
        <button disabled={status !== "pending"} onClick={() => setStatus("denied")} className={`${btn} border border-rose/50 text-rose`}><X className="h-4 w-4" aria-hidden="true" /> Deny</button>
        <button onClick={() => { setAmount(15000); setStatus("changed"); }} className="inline-flex items-center gap-1.5 rounded-lg border border-navy-600 bg-navy-800 px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow">
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Simulate changed payload
        </button>
      </div>
      {status === "approved" && <p className="mt-3 text-sm text-mint" role="status">Approved — lease issuable for this exact payload only. Any change requires fresh review.</p>}
      {status === "denied" && <p className="mt-3 text-sm text-rose" role="status">Denied — no lease issued. Requester notified with reason code.</p>}
      {status === "changed" && <p className="mt-3 text-sm text-amber" role="status">Payload changed ($12,500 → $15,000) — previous approval void. Fresh approval required before execution.</p>}
    </div>
  );
}

const AUDIT_ROWS = [
  { stage: "Request", detail: "GET reports/annual-2026", corr: "ev-7f3a" },
  { stage: "Identity validated", detail: "payments-processor v1.4.2 · tenant acme", corr: "ev-7f3b" },
  { stage: "Decision", detail: "ALLOW · policy v3.2.1 · reason R-101", corr: "ev-7f3c" },
  { stage: "Lease issued", detail: "15m · scope reports/* read", corr: "ev-7f3d" },
  { stage: "Enforcement", detail: "mediated at API gateway", corr: "ev-7f3e" },
  { stage: "Approval", detail: "dual approval · payload-bound", corr: "ev-8e4a" },
  { stage: "Monitoring", detail: "no drift detected", corr: "ev-9c20" },
  { stage: "Revoke", detail: "propagated · 4/4 connectors confirmed", corr: "ev-9c21" },
];

function AuditEvidence() {
  const [q, setQ] = useState("");
  const [exported, setExported] = useState(false);
  const rows = AUDIT_ROWS.filter((r) => `${r.stage} ${r.detail} ${r.corr}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative flex-1 sm:max-w-xs">
          <span className="sr-only">Filter audit events</span>
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by stage, detail or correlation ID…"
            className="w-full rounded-lg border border-navy-600 bg-navy-850 py-2.5 pr-3 pl-9 text-sm text-slate-200 placeholder:text-slate-500 focus:border-cyan-glow/60 focus:outline-none"
          />
        </label>
        <span className="text-xs text-slate-400" aria-live="polite">{rows.length} of {AUDIT_ROWS.length} events</span>
        <button
          onClick={() => setExported(true)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-navy-600 bg-navy-850 px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          <Download className="h-4 w-4" aria-hidden="true" /> Export evidence
        </button>
      </div>
      <ol className="mt-4 space-y-1.5">
        {rows.map((r) => (
          <li key={r.corr} className="flex flex-wrap items-center gap-3 rounded-lg bg-navy-850 px-4 py-2.5 ring-1 ring-white/5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
            <span className="w-36 text-xs font-semibold text-slate-200">{r.stage}</span>
            <span className="flex-1 text-xs text-slate-400">{r.detail}</span>
            <span className="font-mono text-[11px] text-slate-500">{r.corr}</span>
          </li>
        ))}
        {rows.length === 0 && <li className="rounded-lg bg-navy-850 px-4 py-6 text-center text-sm text-slate-400">No events match “{q}”.</li>}
      </ol>
      {exported && <p className="mt-3 text-xs text-mint" role="status">Demo export prepared with integrity metadata + retention label (simulated — no file generated).</p>}
    </div>
  );
}

const CONNECTORS = [
  { name: "Cloud IAM", mode: "Real", healthy: true },
  { name: "API Gateway", mode: "Real", healthy: true },
  { name: "Secrets / PAM", mode: "Adapter-based", healthy: true },
  { name: "Data systems", mode: "Simulated", healthy: true },
  { name: "SIEM / SOAR", mode: "Real", healthy: false },
  { name: "Agent framework", mode: "Adapter-based", healthy: true },
];

function Integrations() {
  const [paused, setPaused] = useState<Record<string, boolean>>({});
  const active = CONNECTORS.filter((c) => !paused[c.name]).length;
  const pct = Math.round((active / CONNECTORS.length) * 100);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <p className="text-sm text-slate-300">Enforcement coverage</p>
        <div className="h-2.5 min-w-40 flex-1 rounded-full bg-navy-700" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Coverage">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-cyan-glow to-violet-glow" animate={{ width: `${pct}%` }} transition={{ duration: 0.4 }} />
        </div>
        <span className="font-mono text-sm font-bold text-slate-100">{pct}%</span>
      </div>
      <ul className="space-y-2">
        {CONNECTORS.map((c) => {
          const isPaused = !!paused[c.name];
          return (
            <li key={c.name} className="flex flex-wrap items-center gap-3 rounded-xl bg-navy-850 px-4 py-3 ring-1 ring-white/5">
              <Plug className={`h-4 w-4 ${isPaused ? "text-slate-500" : "text-cyan-glow"}`} aria-hidden="true" />
              <span className="text-sm font-medium text-slate-200">{c.name}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${isPaused ? "bg-navy-700 text-slate-400" : c.healthy ? "bg-mint/15 text-mint" : "bg-rose/15 text-rose"}`}>
                {isPaused ? "Paused" : c.healthy ? "Healthy" : "Degraded"}
              </span>
              <span className="text-xs text-slate-400">{c.mode}</span>
              <button
                onClick={() => setPaused((p) => ({ ...p, [c.name]: !p[c.name] }))}
                aria-pressed={isPaused}
                className="ml-auto rounded-lg border border-navy-600 bg-navy-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
              >
                {isPaused ? "Resume" : "Pause"}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400"><Lock className="h-3.5 w-3.5 text-amber" aria-hidden="true" /> Known bypass gaps stay visible — coverage never reports a false 100%.</p>
    </div>
  );
}

export default function ConsolePreview() {
  const [activeId, setActiveId] = useState(screens[0].id);
  const [sec, setSec] = useState(0);
  const [paused, setPaused] = useState(false);

  // Screen cards below launch into this demo via a custom event.
  useEffect(() => {
    const onConsole = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (screens.some((s) => s.id === id)) setActiveId(id);
    };
    window.addEventListener("axiomguard:console", onConsole);
    return () => window.removeEventListener("axiomguard:console", onConsole);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [paused]);

  const active = screens.find((s) => s.id === activeId) ?? screens[0];

  return (
    <div className="glass-card mb-10 overflow-hidden">
      {/* Console chrome */}
      <div className="flex flex-wrap items-center gap-3 border-b border-navy-700/70 bg-navy-900/70 px-5 py-3">
        <span className="flex items-center gap-2 text-sm font-semibold text-slate-100">
          <span className={`h-2 w-2 rounded-full bg-mint motion-safe:animate-pulse ${paused ? "opacity-40 [animation-play-state:paused]" : ""}`} aria-hidden="true" />
          {active.title}
        </span>
        <span className="rounded-full border border-amber/40 bg-amber/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber uppercase">
          Live demo · simulated data
        </span>
        <span className="ml-auto flex items-center gap-3">
          <span className="font-mono text-xs text-slate-400 tabular-nums">T+{sec}s</span>
          <button
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex items-center gap-1.5 rounded-lg border border-navy-600 bg-navy-850 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            {paused ? "Resume stream" : "Pause stream"}
          </button>
        </span>
      </div>

      <div className="grid lg:grid-cols-[230px_1fr]">
        {/* Screen tabs */}
        <div className="border-b border-navy-700/70 p-3 lg:border-r lg:border-b-0" role="tablist" aria-label="Console screens">
          <ul className="flex gap-1.5 overflow-x-auto lg:flex-col lg:overflow-visible">
            {screens.map((s) => {
              const Icon = iconMap[s.icon] ?? Gauge;
              const isActive = s.id === activeId;
              return (
                <li key={s.id} className="shrink-0 lg:shrink">
                  <button
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(s.id)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm whitespace-nowrap transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow ${
                      isActive ? "bg-cyan-glow/10 font-semibold text-cyan-100 ring-1 ring-cyan-glow/40" : "text-slate-400 hover:bg-navy-800 hover:text-slate-200"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">{s.num} · {s.title}</span>
                    <span className="sm:hidden">{s.num}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Panel */}
        <div className="min-h-[320px] p-5" role="tabpanel" aria-label={`${active.title} live demo`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {active.id === "command-center" && <CommandCenter sec={sec} />}
              {active.id === "policy-studio" && <PolicyStudio />}
              {active.id === "agent-authority" && <AgentProfile sec={sec} />}
              {active.id === "runtime-monitor" && <RuntimeMonitor sec={sec} />}
              {active.id === "incident-center" && <IncidentCenter />}
              {active.id === "approval-inbox" && <ApprovalInbox />}
              {active.id === "audit-evidence" && <AuditEvidence />}
              {active.id === "integrations" && <Integrations />}
            </motion.div>
          </AnimatePresence>
          <p className="mt-4 border-t border-navy-700/60 pt-3 text-[11px] text-slate-500">
            Live demo of the {active.title} — seeded sample data. {active.purpose}
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Cog,
  Users,
  Layers,
  UserCheck,
  Activity,
  Ban,
  ShieldCheck,
  Lock,
  Gauge,
  CheckCircle2,
  Clock3,
  RefreshCcw,
  type LucideIcon,
} from "lucide-react";

interface Segment {
  id: string;
  label: string;
  detail: string;
  decision: string;
  color: string;
  icon: LucideIcon;
  outcome?: string;
}

const SEGMENTS: Segment[] = [
  { id: "authorize", label: "Authorize", detail: "Every action gets a fresh, explainable policy decision — allow, constrain, step-up, approval or deny.", decision: "ALLOW · CONSTRAIN · STEP_UP", color: "#22d3ee", icon: UserCheck, outcome: "grant" },
  { id: "monitor", label: "Monitor", detail: "Runtime drift and anomaly checks run continuously against the task envelope and lease.", decision: "DRIFT → RE-EVALUATE", color: "#8b5cf6", icon: Activity, outcome: "scope" },
  { id: "revoke", label: "Revoke", detail: "Central invalidation plus downstream propagation tracking — accepted, propagating, confirmed, failed, retrying. Never false success.", decision: "REVOKE", color: "#f472b6", icon: Ban, outcome: "revoke" },
  { id: "enforce", label: "Enforce", detail: "Protected actions are mediated at the resource boundary — a dashboard-only check is not enforcement.", decision: "MEDIATED OR BLOCKED", color: "#818cf8", icon: ShieldCheck, outcome: "block" },
  { id: "restrict", label: "Restrict", detail: "When risk rises, grants narrow, step up or suspend — excess authority is removed, not warned about.", decision: "CONSTRAIN · SUSPEND", color: "#2dd4bf", icon: Lock, outcome: "block" },
  { id: "scope", label: "Scope", detail: "Every grant is task-, resource- and action-bound and time-limited. No standing privilege by default.", decision: "SCOPED LEASE", color: "#38bdf8", icon: Gauge, outcome: "scope" },
];

interface Chip {
  id: string;
  label: string;
  sub: string;
  icon: LucideIcon;
  color: string;
}

const INPUTS: Chip[] = [
  { id: "task", label: "Task Request", sub: "Task · Context · Risk", icon: Cog, color: "#22d3ee" },
  { id: "identity", label: "Agent Identity", sub: "Role · Trust Level", icon: Users, color: "#67e8f9" },
  { id: "resource", label: "Resource Access", sub: "Data · API · Systems", icon: Layers, color: "#a78bfa" },
];

const OUTCOMES: Chip[] = [
  { id: "grant", label: "Grant", sub: "Least Privilege", icon: CheckCircle2, color: "#34d399" },
  { id: "scope", label: "Scope / Limit", sub: "Time · Resource · Action", icon: Clock3, color: "#fbbf24" },
  { id: "block", label: "Block", sub: "Unauthorized / High Risk", icon: Lock, color: "#fb7185" },
  { id: "revoke", label: "Revoke", sub: "On Change / Breach / Completion", icon: RefreshCcw, color: "#a78bfa" },
];

/** hub outcome → simulator scenario id */
const OUTCOME_SCENARIO: Record<string, string> = {
  grant: "safe-read",
  scope: "high-risk",
  block: "out-of-scope",
  revoke: "expired-lease",
};

/** hub input → flow stage index */
const INPUT_FLOW: Record<string, number> = {
  task: 1,
  identity: 3,
  resource: 6,
};

function jumpTo(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function segPos(i: number) {
  const rad = (i * 60 * Math.PI) / 180; // 0° = top, clockwise
  const R = 40;
  return { left: `${50 + R * Math.sin(rad)}%`, top: `${50 - R * Math.cos(rad)}%` };
}

const CIRC = 2 * Math.PI * 128;

export default function AuthorityHub() {
  const [active, setActive] = useState(SEGMENTS[0]);

  const onInput = (chip: Chip) => {
    window.dispatchEvent(new CustomEvent("axiomguard:flow", { detail: INPUT_FLOW[chip.id] ?? 0 }));
    jumpTo("flow");
  };

  const onOutcome = (chip: Chip) => {
    window.dispatchEvent(new CustomEvent("axiomguard:scenario", { detail: OUTCOME_SCENARIO[chip.id] }));
    jumpTo("decisions");
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="grid items-center gap-5 lg:grid-cols-[210px_1fr_210px]">
        {/* inputs — from the hub artwork, wired to the Flow stepper */}
        <div className="order-2 flex flex-wrap justify-center gap-2 lg:order-1 lg:flex-col lg:flex-nowrap lg:items-stretch" aria-label="Hub inputs">
          {INPUTS.map((c) => (
            <button
              key={c.id}
              onClick={() => onInput(c)}
              className="group relative flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3 text-left shadow-[0_0_24px_rgba(34,211,238,0.06)] transition-all hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
            >
              <c.icon className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" style={{ color: c.color }} aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-slate-100">{c.label}</span>
                <span className="block text-[11px] text-slate-400">{c.sub}</span>
              </span>
              <span className="hub-dash-r pointer-events-none absolute top-1/2 -right-8 hidden h-[2px] w-8 -translate-y-1/2 lg:block" aria-hidden="true" />
            </button>
          ))}
          <p className="hidden text-center text-[11px] text-slate-400 lg:block">Click an input → jumps to that flow stage</p>
        </div>

        {/* the wheel */}
        <div className="relative order-1 mx-auto aspect-square w-full max-w-[430px] lg:order-2">
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path
              d="M200 18 C256 52 322 66 352 70 V196 C352 296 288 350 200 382 C112 350 48 296 48 196 V70 C78 66 144 52 200 18 Z"
              fill="rgba(13,22,40,0.35)"
              stroke="rgba(34,211,238,0.35)"
              strokeWidth="1.5"
            />
            <circle cx="200" cy="200" r="162" fill="none" stroke="rgba(139,92,246,0.35)" strokeWidth="1.5" strokeDasharray="2 10" className="hub-ring" />
            {SEGMENTS.map((s, i) => (
              <circle
                key={s.id}
                cx="200"
                cy="200"
                r="128"
                fill="none"
                stroke={s.color}
                strokeWidth="46"
                strokeDasharray={`124 ${CIRC - 124}`}
                transform={`rotate(${i * 60 - 120} 200 200)`}
                opacity={active.id === s.id ? 0.95 : 0.45}
                style={{ transition: "opacity 300ms ease" }}
              />
            ))}
            <circle cx="200" cy="200" r="96" fill="rgba(10,17,32,0.55)" stroke="rgba(124,141,176,0.25)" />
          </svg>

          {/* orbiting packet on the dashed ring */}
          <div className="hub-orbit pointer-events-none absolute inset-[9.5%]" aria-hidden="true">
            <span className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100 shadow-[0_0_10px_3px_rgba(34,211,238,0.6)]" />
          </div>

          {/* center agent */}
          <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-2xl bg-navy-850/90 px-5 py-4 text-center ring-1 ring-cyan-glow/40">
            <Bot className="h-9 w-9 text-cyan-glow motion-safe:animate-[hub-float_3s_ease-in-out_infinite]" aria-hidden="true" />
            <span className="text-sm font-bold text-slate-100">AI Agent</span>
            <span className="text-[10px] tracking-widest text-slate-400 uppercase">under authority</span>
          </div>

          {/* segment buttons */}
          {SEGMENTS.map((s, i) => {
            const pos = segPos(i);
            const isActive = active.id === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setActive(s)}
                onMouseEnter={() => setActive(s)}
                onFocus={() => setActive(s)}
                aria-pressed={isActive}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
                style={pos}
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-full bg-navy-900/90 transition-all"
                  style={{ boxShadow: `inset 0 0 0 1.5px ${s.color}${isActive ? "" : "66"}`, color: s.color, transform: isActive ? "scale(1.15)" : "scale(1)" }}
                >
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold whitespace-nowrap text-slate-100" style={{ textShadow: "0 1px 6px #070b16" }}>
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* outcomes — from the hub artwork, wired to the Decision Simulator */}
        <div className="order-3 flex flex-wrap justify-center gap-2 lg:flex-col lg:flex-nowrap lg:items-stretch" aria-label="Hub outcomes">
          {OUTCOMES.map((c) => (
            <button
              key={c.id}
              onClick={() => onOutcome(c)}
              className={`group relative flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3 text-left shadow-[0_0_24px_rgba(139,92,246,0.06)] transition-all hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow ${
                active.outcome === c.id ? "ring-1" : ""
              }`}
              style={active.outcome === c.id ? { ["--tw-ring-color" as string]: `${c.color}88` } : undefined}
            >
              <span className="hub-dash-l pointer-events-none absolute top-1/2 -left-8 hidden h-[2px] w-8 -translate-y-1/2 lg:block" aria-hidden="true" />
              <c.icon className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" style={{ color: c.color }} aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-slate-100">{c.label}</span>
                <span className="block text-[11px] text-slate-400">{c.sub}</span>
              </span>
            </button>
          ))}
          <p className="hidden text-center text-[11px] text-slate-400 lg:block">Click an outcome → runs it in the simulator</p>
        </div>
      </div>

      {/* segment detail */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto mt-6 max-w-xl text-center"
        aria-live="polite"
      >
        <p className="text-base font-semibold" style={{ color: active.color }}>
          {active.label}
          <span className="ml-3 font-mono text-xs tracking-wider text-slate-400">{active.decision}</span>
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{active.detail}</p>
        <p className="mt-3 text-[11px] text-slate-400">
          Interactive demo — click a segment, input or outcome to explore.
        </p>
      </motion.div>
    </div>
  );
}

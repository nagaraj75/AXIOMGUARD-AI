"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, ShieldCheck, CircleAlert } from "lucide-react";
import Section from "./Section";
import { scenarios, decisionStyles, simulatorMeta } from "@/content/scenarios";

export default function DecisionSimulator() {
  const [activeId, setActiveId] = useState(scenarios[0].id);

  // Hub outcome chips (Hero) drive this simulator via a custom event.
  useEffect(() => {
    const onScenario = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (scenarios.some((s) => s.id === id)) setActiveId(id);
    };
    window.addEventListener("axiomguard:scenario", onScenario);
    return () => window.removeEventListener("axiomguard:scenario", onScenario);
  }, []);
  const scenario = scenarios.find((s) => s.id === activeId) ?? scenarios[0];
  const style = decisionStyles[scenario.decision];

  return (
    <Section
      id="decisions"
      eyebrow={simulatorMeta.title}
      title={simulatorMeta.title}
      subtitle={simulatorMeta.subtitle}
    >
      {/* Scenario rail */}
      <div className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-5" role="tablist" aria-label="Scenario picker">
        {scenarios.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={s.id === activeId}
            onClick={() => setActiveId(s.id)}
            className={`rounded-lg border px-3 py-3 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow ${
              s.id === activeId
                ? "border-cyan-glow/60 bg-cyan-glow/10"
                : "border-navy-700 bg-navy-850 hover:border-navy-600"
            }`}
          >
            <span className="block text-xs font-semibold text-slate-100">{s.label}</span>
            <span className="mt-1 block text-[11px] leading-snug text-slate-400">{s.sub}</span>
          </button>
        ))}
      </div>

      <motion.div
        key={scenario.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="glass-card overflow-hidden"
        aria-live="polite"
      >
        {/* Decision banner */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-700/70 px-6 py-5"
          style={{ background: `linear-gradient(90deg, ${style.color}14, transparent)` }}
        >
          <div className="flex items-center gap-3">
            {scenario.decision === "Allowed" ? (
              <ShieldCheck className="h-6 w-6" style={{ color: style.color }} aria-hidden="true" />
            ) : (
              <CircleAlert className="h-6 w-6" style={{ color: style.color }} aria-hidden="true" />
            )}
            <div>
              <p className="field-label">Decision</p>
              <p className="font-mono text-2xl font-bold tracking-wide" style={{ color: style.color }}>
                {style.label}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold" style={{ color: style.color, borderColor: `${style.color}55`, background: `${style.color}14` }}>
            {scenario.decision}
          </span>
        </div>

        {/* Request → Decision grid */}
        <dl className="grid gap-5 px-6 py-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="field-label">Agent request</dt>
            <dd className="mt-1.5 font-mono text-sm text-slate-200">
              <span className="text-cyan-glow">{scenario.action}</span>{" "}
              {scenario.resource}
            </dd>
          </div>
          <div>
            <dt className="field-label">Payload</dt>
            <dd className="mt-1.5 font-mono text-sm text-slate-200">{scenario.payload}</dd>
          </div>
          <div>
            <dt className="field-label">Policy basis</dt>
            <dd className="mt-1.5 text-sm text-slate-200">{scenario.policyVersion}</dd>
          </div>
          <div>
            <dt className="field-label">Scope</dt>
            <dd className="mt-1.5 text-sm text-slate-300">{scenario.scope}</dd>
          </div>
          <div>
            <dt className="field-label">Constraints</dt>
            <dd className="mt-1.5 text-sm text-slate-300">{scenario.constraints}</dd>
          </div>
          <div>
            <dt className="field-label">Lease expiry</dt>
            <dd className="mt-1.5 text-sm text-slate-300">{scenario.expiry}</dd>
          </div>
        </dl>

        {/* Reason + evidence */}
        <div className="border-t border-navy-700/70 px-6 py-5">
          <p className="text-sm leading-relaxed text-slate-300">
            <span className="font-semibold text-slate-100">Reason:</span> {scenario.reason}. {style.detail}
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <GitBranch className="h-3.5 w-3.5 text-violet-glow" aria-hidden="true" />
            Evidence <span className="font-mono text-slate-400">{scenario.evidence}</span>
            <span className="ml-auto rounded-full border border-amber/30 bg-amber/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber">
              Simulation — illustrative, not enforcement
            </span>
          </p>
        </div>
      </motion.div>
    </Section>
  );
}

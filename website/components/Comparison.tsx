"use client";
import { useState } from "react";
import Section from "./Section";
import { comparisonRows, comparisonMeta } from "@/content/comparison";
import { ArrowRight, Sparkles, Landmark, Layers } from "lucide-react";

type Mode = "both" | "traditional" | "agentic";

export default function Comparison() {
  const [mode, setMode] = useState<Mode>("both");

  const highlight: Record<Mode, { traditional: boolean; agentic: boolean }> = {
    both: { traditional: true, agentic: true },
    traditional: { traditional: true, agentic: false },
    agentic: { traditional: false, agentic: true },
  };
  const h = highlight[mode];

  return (
    <Section
      id="compare"
      eyebrow={comparisonMeta.title}
      title={comparisonMeta.title}
      subtitle={comparisonMeta.subtitle}
    >
      {/* Mode toggle */}
      <div className="mb-6 inline-flex rounded-lg border border-navy-600 bg-navy-850 p-1" role="tablist" aria-label="Highlight mode">
        {(
          [
            { id: "both", label: "Compare both", icon: Layers },
            { id: "traditional", label: "Traditional", icon: Landmark },
            { id: "agentic", label: "Agentic", icon: Sparkles },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={mode === m.id}
            onClick={() => setMode(m.id)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow ${
              mode === m.id
                ? "bg-gradient-to-r from-cyan-glow/20 to-violet-glow/20 text-cyan-glow ring-1 ring-cyan-glow/40"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <m.icon className="h-4 w-4" aria-hidden="true" />
              {m.label}
            </span>
          </button>
        ))}
      </div>

      {/* Table header */}
      <div className="mb-3 hidden grid-cols-[180px_1fr_1fr] gap-4 px-4 text-xs font-semibold tracking-widest text-slate-400 uppercase sm:grid">
        <span>Gap</span>
        <span className={`transition-opacity ${h.traditional ? "opacity-100" : "opacity-30"}`}>Traditional</span>
        <span className={`transition-opacity ${h.agentic ? "opacity-100" : "opacity-30"}`}>Agentic (AXIOMGUARD)</span>
      </div>

      <div className="space-y-3">
        {comparisonRows.map((row) => (
          <div
            key={row.id}
            className="glass-card grid gap-3 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-glow/30 sm:gap-4 sm:p-6 md:grid-cols-[180px_1fr_1fr]"
          >
            <div className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow/70" aria-hidden="true" />
              <span className="text-sm font-semibold text-slate-200">{row.pain}</span>
            </div>
            <div
              className={`rounded-lg p-3 transition-opacity ${h.traditional ? "bg-navy-800/60 opacity-100" : "opacity-40"}`}
            >
              <p className="text-sm leading-relaxed text-slate-400">{row.traditional}</p>
            </div>
            <div
              className={`rounded-lg border border-cyan-glow/20 bg-cyan-glow/5 p-3 transition-opacity ${h.agentic ? "opacity-100" : "opacity-40"}`}
            >
              <p className="text-sm leading-relaxed text-slate-200">{row.agentic}</p>
              <p className="mt-2 text-xs leading-relaxed text-cyan-glow/80">Why it matters: {row.why}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

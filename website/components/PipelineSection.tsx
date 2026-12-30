"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Section from "./Section";
import { pipelineNodes, pipelinePhases, pipelineMeta } from "@/content/pipeline";

export default function PipelineSection() {
  const [activeId, setActiveId] = useState(pipelineNodes[0].id);
  const active = pipelineNodes.find((n) => n.id === activeId) ?? pipelineNodes[0];

  return (
    <Section
      id="pipeline"
      eyebrow={pipelineMeta.title}
      title={pipelineMeta.title}
      subtitle={pipelineMeta.subtitle}
    >
      <figure className="glass-card mb-8 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/flow-pipeline.svg" alt="Concept pipeline diagram: agent orb passing through identity, policy, lease and monitoring gates" className="aspect-[10/3] w-full object-cover" />
        <figcaption className="border-t border-navy-700/70 px-5 py-3 text-xs text-slate-400">
          Concept pipeline art (code-drawn SVG) — module relationships, not a live system.
        </figcaption>
      </figure>
      {/* Phase legend */}
      <div className="mb-6 flex flex-wrap gap-3">
        {Object.entries(pipelinePhases).map(([phase, meta]) => (
          <span key={phase} className="inline-flex items-center gap-2 rounded-full border border-navy-600 bg-navy-850 px-3 py-1.5 text-xs font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full" style={{ background: meta.color }} aria-hidden="true" />
            {meta.label}
          </span>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Node rail */}
        <ol className="flex flex-col gap-2" aria-label="Pipeline modules">
          {pipelineNodes.map((node, i) => {
            const meta = pipelinePhases[node.phase];
            const isActive = node.id === activeId;
            return (
              <li key={node.id}>
                <button
                  onClick={() => setActiveId(node.id)}
                  aria-pressed={isActive}
                  className={`w-full rounded-lg border px-5 py-4 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow ${
                    isActive
                      ? "border-cyan-glow/60 bg-cyan-glow/10"
                      : "border-navy-700 bg-navy-850 hover:border-navy-600 hover:bg-navy-800"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg font-mono text-xs font-bold"
                      style={{ color: meta.color, background: `${meta.color}1f`, boxShadow: `inset 0 0 0 1px ${meta.color}55` }}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-slate-100">{node.label}</span>
                      <span className="mt-0.5 block text-xs text-slate-400">{pipelinePhases[node.phase].label} · {node.prerequisite}</span>
                    </span>
                    <ChevronRight className={`h-4 w-4 text-slate-400 transition-transform ${isActive ? "rotate-90 text-cyan-glow" : ""}`} aria-hidden="true" />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Detail card — sticky on desktop */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-card sticky top-24 self-start p-6"
          aria-live="polite"
        >
          <p className="field-label">Module detail</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-50">{active.label}</h3>
          <span
            className="mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
            style={{ color: pipelinePhases[active.phase].color, background: `${pipelinePhases[active.phase].color}1a` }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: pipelinePhases[active.phase].color }} aria-hidden="true" />
            {pipelinePhases[active.phase].label}
          </span>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">{active.responsibility}</p>
          <dl className="mt-5 border-t border-navy-700/70 pt-4 text-xs">
            <dt className="field-label">Prerequisite</dt>
            <dd className="mt-1 text-slate-300">{active.prerequisite}</dd>
          </dl>
          <p className="mt-5 rounded-lg border border-dashed border-amber/30 bg-amber/5 px-3 py-2.5 text-[11px] leading-relaxed text-amber/90">
            Concept architecture diagram — shows module relationships, not a live system.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}

"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, Play, Pause, RotateCcw, Check } from "lucide-react";
import Section from "./Section";
import { pipelineNodes, pipelinePhases, pipelineMeta } from "@/content/pipeline";

export default function PipelineSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const active = pipelineNodes[activeIdx];
  const activeMeta = pipelinePhases[active.phase];
  const progress = ((activeIdx + 1) / pipelineNodes.length) * 100;

  // Auto-play tour: advance one module every 2.6s, stop at the end.
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (activeIdx >= pipelineNodes.length - 1) setPlaying(false);
      else setActiveIdx((i) => i + 1);
    }, 2600);
    return () => window.clearTimeout(t);
  }, [playing, activeIdx]);

  const select = (i: number) => {
    setActiveIdx(i);
    setPlaying(false);
  };

  const step = (dir: 1 | -1) => {
    setPlaying(false);
    setActiveIdx((i) => Math.min(pipelineNodes.length - 1, Math.max(0, i + dir)));
  };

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

      {/* Controls */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-glow to-violet-glow px-4 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          {playing ? "Pause tour" : "Play pipeline tour"}
        </button>
        <button
          onClick={() => step(-1)}
          disabled={activeIdx === 0}
          aria-label="Previous pipeline module"
          className="inline-flex items-center gap-1.5 rounded-lg border border-navy-600 bg-navy-850 px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors enabled:hover:border-cyan-glow/40 enabled:hover:text-cyan-glow disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Prev
        </button>
        <button
          onClick={() => step(1)}
          disabled={activeIdx === pipelineNodes.length - 1}
          aria-label="Next pipeline module"
          className="inline-flex items-center gap-1.5 rounded-lg border border-navy-600 bg-navy-850 px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors enabled:hover:border-cyan-glow/40 enabled:hover:text-cyan-glow disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => { setActiveIdx(0); setPlaying(false); }}
          aria-label="Restart pipeline tour"
          className="inline-flex items-center gap-1.5 rounded-lg border border-navy-600 bg-navy-850 px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-cyan-glow/40 hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Restart
        </button>
        <span className="ml-auto text-xs text-slate-400" aria-live="polite">
          Module {activeIdx + 1} of {pipelineNodes.length} · {activeMeta.label} phase
        </span>
      </div>

      {/* Animated progress track with travelling packet */}
      <div className="relative mb-6 h-2 overflow-visible rounded-full bg-navy-800" role="progressbar" aria-valuenow={activeIdx + 1} aria-valuemin={1} aria-valuemax={pipelineNodes.length} aria-label="Pipeline progress">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${activeMeta.color}, #8b5cf6)` }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        <motion.span
          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-navy-950 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
          style={{ background: activeMeta.color }}
          animate={{ left: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          aria-hidden="true"
        />
      </div>

      {/* Phase legend */}
      <div className="mb-6 flex flex-wrap gap-3">
        {Object.entries(pipelinePhases).map(([phase, meta]) => (
          <span
            key={phase}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              phase === active.phase ? "text-slate-100" : "border-navy-600 bg-navy-850 text-slate-400"
            }`}
            style={phase === active.phase ? { borderColor: `${meta.color}88`, background: `${meta.color}1a` } : undefined}
            aria-current={phase === active.phase ? "true" : undefined}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: meta.color }} aria-hidden="true" />
            {meta.label}
          </span>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Node rail */}
        <ol className="relative flex flex-col gap-2" aria-label="Pipeline modules">
          <span className="absolute top-2 bottom-2 left-[37px] w-px bg-navy-700/70" aria-hidden="true" />
          {pipelineNodes.map((node, i) => {
            const meta = pipelinePhases[node.phase];
            const isActive = i === activeIdx;
            const done = i < activeIdx;
            return (
              <li key={node.id} className="relative">
                <button
                  onClick={() => select(i)}
                  aria-pressed={isActive}
                  aria-current={isActive ? "step" : undefined}
                  className={`w-full rounded-lg border px-5 py-4 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow ${
                    isActive
                      ? "border-cyan-glow/60 bg-cyan-glow/10"
                      : done
                        ? "border-navy-700 bg-navy-850 opacity-80 hover:opacity-100"
                        : "border-navy-700 bg-navy-850 hover:border-navy-600 hover:bg-navy-800"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-lg font-mono text-xs font-bold"
                      style={{
                        color: done ? "#070b16" : meta.color,
                        background: done ? meta.color : `${meta.color}1f`,
                        boxShadow: `inset 0 0 0 1px ${meta.color}55${isActive ? ", 0 0 14px " + meta.color + "66" : ""}`,
                      }}
                      aria-hidden="true"
                    >
                      {done ? <Check className="h-4 w-4" /> : String(i + 1).padStart(2, "0")}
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
          <p className="field-label">Module {String(activeIdx + 1).padStart(2, "0")} detail</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-50">{active.label}</h3>
          <span
            className="mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
            style={{ color: activeMeta.color, background: `${activeMeta.color}1a` }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: activeMeta.color }} aria-hidden="true" />
            {activeMeta.label}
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

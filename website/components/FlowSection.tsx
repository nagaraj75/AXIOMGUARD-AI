"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, ArrowRight } from "lucide-react";
import Section from "./Section";
import { flowStages, flowStagesMeta } from "@/content/flow";

export default function FlowSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setTimeout(() => {
      setActive((a) => (a + 1) % flowStages.length);
      if (active + 1 === flowStages.length) setPlaying(false);
    }, 2800);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [playing, active]);

  // Auto-start the tour the first time the section scrolls into view.
  useEffect(() => {
    const el = document.getElementById("flow");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Hub input chips (Hero) jump to a flow stage via a custom event.
  useEffect(() => {
    const onFlow = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      if (Number.isInteger(idx) && idx >= 0 && idx < flowStages.length) {
        setActive(idx);
        setPlaying(false);
      }
    };
    window.addEventListener("axiomguard:flow", onFlow);
    return () => window.removeEventListener("axiomguard:flow", onFlow);
  }, []);

  const stage = flowStages[active];

  return (
    <Section
      id="flow"
      eyebrow={flowStagesMeta.title}
      title={flowStagesMeta.title}
      subtitle={flowStagesMeta.subtitle}
    >
      {/* Controls */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-glow to-violet-glow px-4 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          {playing ? "Pause" : "Auto-play flow"}
        </button>
        <button
          onClick={() => { setActive(0); setPlaying(false); }}
          className="inline-flex items-center gap-2 rounded-lg border border-navy-600 bg-navy-850 px-4 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:border-cyan-glow/40 hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
        <span className="ml-auto text-xs text-slate-400" aria-live="polite">
          Stage {active + 1} of {flowStages.length}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Stage rail */}
        <ol className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {flowStages.map((s, i) => (
            <li key={s.id} className="min-w-[140px] lg:min-w-0">
              <button
                onClick={() => { setActive(i); setPlaying(false); }}
                aria-current={i === active ? "step" : undefined}
                className={`w-full rounded-lg border px-3 py-2.5 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow ${
                  i === active
                    ? "border-cyan-glow/60 bg-cyan-glow/10 text-slate-100"
                    : i < active
                      ? "border-navy-700 bg-navy-850 text-slate-400"
                      : "border-navy-700 bg-navy-850 text-slate-400 hover:border-navy-600 hover:text-slate-300"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                      i === active ? "bg-cyan-glow text-navy-950" : i < active ? "bg-navy-600 text-slate-200" : "bg-navy-700 text-slate-400"
                    }`}
                    aria-hidden="true"
                  >
                    {s.step}
                  </span>
                  <span className="text-xs font-semibold">{s.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        {/* Detail panel */}
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="glass-card flex min-h-[320px] flex-col justify-between p-6 sm:p-8"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan-glow/25 to-violet-glow/25 font-mono text-base font-bold text-cyan-glow ring-1 ring-cyan-glow/40" aria-hidden="true">
                {String(stage.step).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-slate-100">{stage.title}</h3>
                <p className="text-sm text-cyan-glow">{stage.short}</p>
              </div>
            </div>

            <p className="mt-5 leading-relaxed text-slate-300">{stage.detail}</p>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="field-label">Inputs</dt>
                <dd className="mt-1.5 text-sm text-slate-300">{stage.inputs}</dd>
              </div>
              <div>
                <dt className="field-label">Outputs</dt>
                <dd className="mt-1.5 text-sm text-slate-300">{stage.outputs}</dd>
              </div>
            </dl>

            {stage.decisionStates.length > 0 && (
              <fieldset className="mt-6">
                <legend className="field-label mb-2">Decision states in play</legend>
                <div className="flex flex-wrap gap-2">
                  {stage.decisionStates.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-cyan-glow/30 bg-cyan-glow/10 px-3 py-1 text-xs font-medium text-cyan-glow"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </fieldset>
            )}
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-navy-700/70 pt-5 text-xs text-slate-400">
            <ArrowRight className="h-3.5 w-3.5 text-violet-glow" aria-hidden="true" />
            <span>
              Stage {stage.step} of {flowStages.length} — {flowStages.length - stage.step} stage(s) remaining
            </span>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

"use client";
import { motion } from "framer-motion";
import {
  Gauge,
  ScrollText,
  Fingerprint,
  Activity,
  Siren,
  UserCheck,
  FileSearch,
  Plug,
} from "lucide-react";
import Section from "./Section";
import ConsolePreview from "./ConsolePreview";
import { screens, screensMeta } from "@/content/screens";

const iconMap: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>> = {
  gauge: Gauge,
  scroll: ScrollText,
  fingerprint: Fingerprint,
  activity: Activity,
  siren: Siren,
  "user-check": UserCheck,
  "file-search": FileSearch,
  plug: Plug,
};

export default function ScreensSection() {
  return (
    <Section
      id="screens"
      eyebrow={screensMeta.title}
      title={screensMeta.title}
      subtitle={screensMeta.subtitle}
    >
      <ConsolePreview />
      <p className="field-label mb-4">Screen specifications</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {screens.map((s, i) => {
          const Icon = iconMap[s.icon] ?? Gauge;
          return (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className="group relative flex min-h-[240px] flex-col overflow-hidden rounded-xl border border-navy-700 bg-navy-850 p-5 transition-colors hover:border-cyan-glow/40"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-to-br from-cyan-glow/20 to-violet-glow/20 ring-1 ring-cyan-glow/30">
                  <Icon className="h-5 w-5 text-cyan-glow" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-bold text-slate-400">{s.num}</span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-100">{s.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-cyan-glow/80">{s.purpose}</p>
              <ul className="mt-3 flex-1 space-y-1.5">
                {s.features.slice(0, 3).map((f) => (
                  <li key={f} className="text-xs leading-relaxed text-slate-400">
                    <span className="mr-1.5 text-cyan-glow" aria-hidden="true">▸</span>
                    {f}
                  </li>
                ))}
              </ul>
              <span className="mt-3 text-xs font-medium text-slate-400">Spec preview — concept</span>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}

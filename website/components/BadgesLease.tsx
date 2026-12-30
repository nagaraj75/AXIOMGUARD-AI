"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Gauge,
  UserCheck,
  X,
  Pause,
  OctagonX,
  Clock,
  Fingerprint,
  TimerReset,
  ArrowLeftRight,
  RefreshCcw,
  Ban,
} from "lucide-react";
import Section from "./Section";
import { badges, badgesMeta, leaseDemo } from "@/content/badges";

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: CSSProperties; "aria-hidden"?: boolean | "true" }>> = {
  check: Check,
  gauge: Gauge,
  "user-check": UserCheck,
  x: X,
  pause: Pause,
  "octagon-x": OctagonX,
  clock: Clock,
};

function formatDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function BadgesLease() {
  const [remaining, setRemaining] = useState(leaseDemo.leaseDurationSec);

  useEffect(() => {
    const t = window.setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => window.clearInterval(t);
  }, []);

  const expired = remaining === 0;

  return (
    <Section
      id="states"
      eyebrow={badgesMeta.title}
      title={badgesMeta.title}
      subtitle={badgesMeta.subtitle}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Badges */}
        <div>
          <ul className="grid gap-3 sm:grid-cols-2" aria-label="Decision states">
            {badges.map((b) => {
              const Icon = iconMap[b.icon] ?? Check;
              return (
                <motion.li
                  key={b.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="flex items-start gap-3 rounded-xl border border-navy-700 bg-navy-850 p-4"
                >
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                    style={{ background: `${b.color}1f`, boxShadow: `inset 0 0 0 1px ${b.color}55` }}
                    aria-hidden="true"
                  >
                    <Icon className="h-4.5 w-4.5" style={{ color: b.color }} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold" style={{ color: b.color }}>
                      {b.label}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-400">{b.detail}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Lease anatomy */}
        <div className="glass-card flex flex-col p-6">
          <div className="flex items-center justify-between">
            <p className="field-label">Authority lease anatomy</p>
            <span
              className={`rounded-full border px-3 py-1 text-[11px] font-bold tracking-wide ${
                expired ? "border-slate-400/40 text-slate-400" : "border-mint/40 text-mint"
              }`}
            >
              {expired ? "EXPIRED" : "LIVE (DEMO)"}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-50">
            {expired ? "Lease expired" : "Scoped lease"}
          </h3>
          <p className="mt-1 font-mono text-xs text-slate-400">{leaseDemo.agent}</p>

          <dl className="mt-5 flex-1 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3 border-b border-navy-700/60 pb-3">
              <dt className="inline-flex items-center gap-2 text-slate-400">
                <Fingerprint className="h-4 w-4 text-violet-glow" aria-hidden="true" />
                Owner · version
              </dt>
              <dd className="text-right text-slate-200">{leaseDemo.owner} · {leaseDemo.version}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-navy-700/60 pb-3">
              <dt className="inline-flex items-center gap-2 text-slate-400">
                <TimerReset className="h-4 w-4 text-cyan-glow" aria-hidden="true" />
                Expiry countdown
              </dt>
              <dd
                className={`font-mono text-lg font-bold tabular-nums ${expired ? "text-slate-400" : "text-cyan-glow"}`}
                aria-live="off"
              >
                {expired ? "00:00" : formatDuration(remaining)}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3 border-b border-navy-700/60 pb-3">
              <dt className="inline-flex items-center gap-2 text-slate-400">
                <ArrowLeftRight className="h-4 w-4 text-amber" aria-hidden="true" />
                Scope summary
              </dt>
              <dd className="max-w-[220px] text-right text-xs leading-relaxed text-slate-200">{leaseDemo.scopeSummary}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-navy-700/60 pb-3">
              <dt className="inline-flex items-center gap-2 text-slate-400">
                <RefreshCcw className="h-4 w-4 text-violet-glow" aria-hidden="true" />
                Renewability
              </dt>
              <dd className="text-right text-xs text-slate-200">{leaseDemo.renewability}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="inline-flex items-center gap-2 text-slate-400">
                <Ban className="h-4 w-4 text-rose" aria-hidden="true" />
                Revoke state
              </dt>
              <dd className="text-right text-xs text-slate-200">{leaseDemo.revokeState}</dd>
            </div>
          </dl>

          <p className="mt-5 rounded-lg border border-dashed border-amber/30 bg-amber/5 px-3 py-2.5 text-[11px] leading-relaxed text-amber/90">
            Illustrative countdown — not a production timer.
          </p>
          {expired && (
            <button
              onClick={() => setRemaining(leaseDemo.leaseDurationSec)}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-glow to-violet-glow px-4 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
            >
              Renew demo lease
            </button>
          )}
        </div>
      </div>
    </Section>
  );
}

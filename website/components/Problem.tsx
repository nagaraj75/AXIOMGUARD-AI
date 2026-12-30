import Section from "./Section";
import { CircleX, ShieldCheck } from "lucide-react";

export default function Problem() {
  return (
    <Section
      id="problem"
      eyebrow="The problem"
      title="Agents outpace governance"
      subtitle="Autonomous agents act faster, farther and more often than any human approval process can track. The gap is not intelligence — it is authority."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-card group p-7 transition-transform duration-300 hover:-translate-y-1">
          <CircleX className="h-7 w-7 text-rose transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-semibold text-slate-100">Ungoverned acting</h3>
          <p className="mt-3 leading-relaxed text-slate-400">
            An agent with a standing grant can act on live systems long after its task is done.
            Nobody sees the window between &quot;approved&quot; and &quot;executed&quot; — and nobody
            re-checks the action once it is in flight.
          </p>
        </div>
        <div className="glass-card group border-mint/30 p-7 transition-transform duration-300 hover:-translate-y-1">
          <ShieldCheck className="h-7 w-7 text-mint transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-semibold text-slate-100">Governed acting</h3>
          <p className="mt-3 leading-relaxed text-slate-400">
            Every action is validated against a bounded task envelope, a versioned policy
            decision point, and a short-lived, scoped lease — then mediated at the resource
            boundary and audited end to end.
          </p>
        </div>
      </div>
      <figure className="glass-card mt-6 overflow-hidden">
        <svg viewBox="0 0 1200 360" className="aspect-[10/3] w-full" role="img" aria-label="The governed agent: policy rings around an agent core with a lease timer arc">
          <defs>
            <radialGradient id="problem-core" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#67e8f9" />
              <stop offset="1" stopColor="#0d1628" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="problem-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <circle cx="600" cy="180" r="220" fill="url(#problem-core)" opacity="0.5" />
          <circle cx="600" cy="180" r="150" fill="none" stroke="url(#problem-ring)" strokeWidth="3" strokeDasharray="6 10" opacity="0.8" className="hub-ring" />
          <circle cx="600" cy="180" r="118" fill="none" stroke="#22d3ee" strokeWidth="2" opacity="0.5" />
          <path d="M600 62 a118 118 0 0 1 102 59" fill="none" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
          <path d="M698 270 a118 118 0 0 1 -196 0" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          <circle cx="600" cy="180" r="62" fill="#0d1628" stroke="#22d3ee" strokeWidth="2" />
          <circle cx="580" cy="168" r="7" fill="#67e8f9" />
          <circle cx="620" cy="168" r="7" fill="#67e8f9" />
          <path d="M578 196 q22 14 44 0" fill="none" stroke="#67e8f9" strokeWidth="3" strokeLinecap="round" />
          <g fontFamily="monospace" fontSize="15" fill="#94a3b8" textAnchor="middle">
            <text x="600" y="44">POLICY RING</text>
            <text x="760" y="112" fill="#34d399">LEASE ISSUED</text>
            <text x="465" y="305" fill="#fbbf24">TTL ARC</text>
          </g>
        </svg>
        <figcaption className="border-t border-navy-700/70 px-5 py-3 text-xs text-slate-400">
          The governed agent — policy rings plus a lease TTL arc.
        </figcaption>
      </figure>
    </Section>
  );
}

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
        <div className="glass-card p-7">
          <CircleX className="h-7 w-7 text-rose" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-semibold text-slate-100">Ungoverned acting</h3>
          <p className="mt-3 leading-relaxed text-slate-400">
            An agent with a standing grant can act on live systems long after its task is done.
            Nobody sees the window between &quot;approved&quot; and &quot;executed&quot; — and nobody
            re-checks the action once it is in flight.
          </p>
        </div>
        <div className="glass-card border-mint/30 p-7">
          <ShieldCheck className="h-7 w-7 text-mint" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-semibold text-slate-100">Governed acting</h3>
          <p className="mt-3 leading-relaxed text-slate-400">
            Every action is validated against a bounded task envelope, a versioned policy
            decision point, and a short-lived, scoped lease — then mediated at the resource
            boundary and audited end to end.
          </p>
        </div>
      </div>
      <figure className="glass-card mt-6 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-authority.svg" alt="Concept: agent orb sealed inside concentric policy rings with a lease timer arc" className="aspect-[10/3] w-full object-cover" />
        <figcaption className="border-t border-navy-700/70 px-5 py-3 text-xs text-slate-400">
          Concept art (code-drawn SVG) — the governed agent: policy rings plus a lease TTL arc, not a product screenshot.
        </figcaption>
      </figure>
    </Section>
  );
}

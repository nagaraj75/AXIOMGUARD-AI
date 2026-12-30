import { ChevronRight, CircleDot } from "lucide-react";
import { siteMeta } from "@/content/trust";
import BrandMark from "./BrandMark";

export default function CtaFooter() {
  return (
    <footer className="relative border-t border-navy-700/60 bg-navy-950">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[1px] w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-glow/60 to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="relative inline-block">
            <span className="absolute inset-0 -z-10 rounded-full bg-violet-glow/30 blur-2xl motion-safe:animate-pulse" aria-hidden="true" />
            <BrandMark className="h-16 w-[4.5rem]" />
          </span>
          <p className="mt-3 text-sm font-bold tracking-[0.28em] text-slate-100">
            AXIOMGUARD <span className="text-cyan-glow">AI</span>
          </p>
          <h2 className="mt-6 max-w-2xl text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            {siteMeta.tagline}
          </h2>
          <p className="mt-4 max-w-xl text-slate-400">
            Agents deserve acting power. Your infrastructure deserves to know — and to control — exactly what that is.
          </p>
          <a
            href="#top"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-glow to-violet-glow px-6 py-3.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
          >
            Back to top
            <ChevronRight className="h-4 w-4 -rotate-90" aria-hidden="true" />
          </a>
          <p className="mt-6 inline-flex items-center gap-2 text-xs text-slate-400">
            <CircleDot className="h-3.5 w-3.5 text-cyan-glow" aria-hidden="true" />
            Intro concept — seeded demo data, not production enforcement
          </p>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-navy-700/60 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 AXIOMGUARD AI — Runtime Authority &amp; Permission Intelligence Platform</p>
          <p className="font-mono">Interactive demo · Seeded sample data</p>
        </div>
      </div>
    </footer>
  );
}

"use client";
import { motion } from "framer-motion";
import { ChevronRight, CircleDot } from "lucide-react";
import AuthorityHub from "./AuthorityHub";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet-glow/20 blur-[140px]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-60 -left-40 h-[380px] w-[380px] rounded-full bg-cyan-glow/15 blur-[120px]" aria-hidden="true" />

      {/* wave horizon — from the hub artwork, borderless (stroke only) */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-40 sm:h-52"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wave-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="0.5" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M0 150 C240 90 480 190 720 140 C960 90 1200 180 1440 120" fill="none" stroke="url(#wave-grad)" strokeWidth="2" />
        <path d="M0 185 C260 130 520 215 760 170 C1000 125 1220 205 1440 155" fill="none" stroke="url(#wave-grad)" strokeWidth="1.2" opacity="0.5" />
        <path d="M0 120 C300 60 560 155 820 105 C1080 55 1260 145 1440 90" fill="none" stroke="url(#wave-grad)" strokeWidth="1" opacity="0.35" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="field-label inline-flex items-center gap-2 rounded-full bg-cyan-glow/5 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
            Runtime Authority &amp; Permission Intelligence
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Intelligence to Act.
            <br />
            <span className="accent-text">Authority to Control.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            AXIOMGUARD governs every action an autonomous agent takes — bounded, time-limited,
            policy-versioned and enforceable at runtime. Not a dashboard. Not a prototype.
            An enforcement layer contracts around every grant.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#flow"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-glow to-violet-glow px-5 py-3 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
            >
              Explore the flow
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#compare"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-850 px-5 py-3 text-sm font-semibold text-slate-200 ring-1 ring-white/10 transition-colors hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
            >
              Compare approaches
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mt-14"
        >
          <AuthorityHub />
          <p className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
            <CircleDot className="h-3.5 w-3.5 text-cyan-glow" aria-hidden="true" />
            Interactive concept rebuilt in-page from the hub artwork — seeded demo data, not a live product
          </p>
        </motion.div>
      </div>
    </section>
  );
}

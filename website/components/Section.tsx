"use client";
import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="field-label inline-flex items-center gap-2">
      <span className="h-px w-6 bg-cyan-glow/60" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      className={`relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 ${className}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mb-12 max-w-3xl">
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>}
      </div>
      {children}
    </motion.section>
  );
}

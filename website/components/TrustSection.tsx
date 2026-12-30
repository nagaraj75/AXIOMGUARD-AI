"use client";
import { motion } from "framer-motion";
import {
  ShieldBan,
  Timer,
  UserCheck,
  Waypoints,
  Lock,
  FileSearch,
} from "lucide-react";
import Section from "./Section";
import { trustItems, trustMeta } from "@/content/trust";

const iconMap: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>> = {
  "shield-ban": ShieldBan,
  timer: Timer,
  "user-check": UserCheck,
  waypoints: Waypoints,
  lock: Lock,
  "file-search": FileSearch,
};

export default function TrustSection() {
  return (
    <Section
      id="trust"
      eyebrow="Built-in guardrails"
      title={trustMeta.title}
      subtitle={trustMeta.subtitle}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trustItems.map((item, i) => {
          const Icon = iconMap[item.icon] ?? ShieldBan;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="glass-card p-6"
            >
              <Icon className="h-6 w-6 text-violet-glow" aria-hidden="true" />
              <h3 className="mt-4 text-base font-semibold text-slate-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

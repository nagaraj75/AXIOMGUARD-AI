"use client";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import BrandMark from "./BrandMark";

const links = [
  { id: "flow", label: "Flow" },
  { id: "pipeline", label: "Pipeline" },
  { id: "compare", label: "Compare" },
  { id: "decisions", label: "Decisions" },
  { id: "screens", label: "Screens" },
  { id: "trust", label: "Trust" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-navy-700/60 bg-navy-950/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div
        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-cyan-glow to-violet-glow"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5" aria-label="AXIOMGUARD AI — back to top">
          <BrandMark className="h-9 w-10 shrink-0" />
          <span className="text-sm font-bold tracking-[0.18em] text-slate-50">
            AXIOMGUARD <span className="text-cyan-glow">AI</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-navy-800 hover:text-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#decisions"
          className="group inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-glow to-violet-glow px-4 py-2 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          View Demo
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

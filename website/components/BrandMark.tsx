"use client";
import { useId } from "react";

/**
 * AXIOMGUARD AI brand mark — redesigned from the hub artwork lockup:
 * a Λ apex with an orbit swoosh, cyan → violet gradient.
 * Rendered as native inline SVG on a transparent background (no box, no border).
 */
export default function BrandMark({ className = "h-9 w-10" }: { className?: string }) {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 72 64" className={className} role="img" aria-label="AXIOMGUARD AI logo" focusable="false">
      <defs>
        <linearGradient id={`bm-${gid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {/* orbit — back pass */}
      <ellipse
        cx="36"
        cy="42"
        rx="30"
        ry="9"
        fill="none"
        stroke={`url(#bm-${gid})`}
        strokeWidth="3"
        opacity="0.55"
        transform="rotate(-16 36 42)"
      />
      {/* Λ apex */}
      <path
        d="M16 56 L36 9 L56 56"
        fill="none"
        stroke={`url(#bm-${gid})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* orbit — front pass sweeping across the legs */}
      <path
        d="M7 47 C 22 56, 50 56, 65 38"
        fill="none"
        stroke={`url(#bm-${gid})`}
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.95"
      />
    </svg>
  );
}

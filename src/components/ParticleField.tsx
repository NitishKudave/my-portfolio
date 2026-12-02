"use client";

import { useMemo } from "react";

const PALETTE = [
  "var(--accent-amber)",
  "var(--accent-coral)",
  "var(--accent-emerald)",
  "var(--accent-gold)",
];

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/** Hydration-safe drifting warm golden/emerald dust flecks. */
export default function ParticleField() {
  const particles = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const r1 = pseudoRandom(i + 1);
      const r2 = pseudoRandom(i + 37);
      const r3 = pseudoRandom(i + 73);
      const r4 = pseudoRandom(i + 109);
      const r5 = pseudoRandom(i + 149);
      return {
        id: i,
        size: Number((r1 * 2.2 + 1.2).toFixed(2)),
        left: Number((r2 * 100).toFixed(2)),
        delay: Number((r3 * 16).toFixed(2)),
        duration: Number((r4 * 14 + 16).toFixed(2)),
        color: PALETTE[i % PALETTE.length],
        opacity: Number((r5 * 0.3 + 0.12).toFixed(2)),
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            background: p.color,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}

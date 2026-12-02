"use client";

const stack = [
  "Python",
  "Django & DRF",
  "React.js",
  "Next.js",
  "TypeScript",
  "Flutter",
  "PostgreSQL",
  "MySQL",
  "AWS & Bedrock",
  "Docker",
  "Firebase",
  "CI/CD",
];

/** Clean single-row monochrome stack ticker. */
export default function TechMarquee() {
  const repeated = [...stack, ...stack];

  return (
    <div
      className="relative z-10 w-full py-5 overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)] marquee-wrapper"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div className="animate-marquee">
        {repeated.map((label, i) => (
          <div
            key={`${label}-${i}`}
            className="mx-5 text-xs sm:text-sm font-mono text-[var(--text-muted)] flex items-center gap-3 whitespace-nowrap hover:text-[var(--text-primary)] transition-colors"
          >
            <span className="w-1 h-1 rounded-full bg-[var(--accent)]" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

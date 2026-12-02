"use client";

const rowOne = [
  "Python",
  "Django & DRF",
  "React.js",
  "Next.js",
  "Flutter",
  "PostgreSQL",
  "REST APIs",
  "TypeScript",
];

const rowTwo = [
  "AWS Bedrock & Cloud",
  "Docker",
  "CI/CD Pipelines",
  "Firebase & Firestore",
  "MySQL",
  "OAuth 2.0 & RBAC",
  "Tailwind CSS",
  "Linux Ops",
];

function MarqueeTrack({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const repeated = [...items, ...items];
  return (
    <div className={reverse ? "animate-marquee-reverse" : "animate-marquee"}>
      {repeated.map((label, i) => (
        <div
          key={`${label}-${i}`}
          className="mx-2.5 px-5 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-xs sm:text-sm font-mono text-[var(--text-secondary)] flex items-center gap-2.5 whitespace-nowrap hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-400" />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

/** Dual-row kinetic tech stack strip with pause-on-hover and edge fade masks. */
export default function TechMarquee() {
  return (
    <div
      className="relative z-10 w-full py-9 overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--surface-muted)] marquee-wrapper"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div className="flex flex-col gap-3">
        <MarqueeTrack items={rowOne} />
        <MarqueeTrack items={rowTwo} reverse />
      </div>
    </div>
  );
}

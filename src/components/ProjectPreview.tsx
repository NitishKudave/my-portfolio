import type { ProjectSpec } from "@/data/portfolio";

/** Sleek stylized mini interface preview rendered cleanly inside each project card. */
export default function ProjectPreview({ kind }: { kind: ProjectSpec["previewKind"] }) {
  return (
    <div className="relative h-36 w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)] p-4 flex flex-col justify-between group-hover:border-[var(--accent-border)] transition-colors">
      {/* Subtle architectural grid sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Top miniature chrome dots */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
          <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
          <span className="w-2 h-2 rounded-full bg-[var(--accent)]/80" />
        </div>
        <span className="text-[10px] font-mono text-[var(--text-subtle)] uppercase tracking-wider">
          {kind}
        </span>
      </div>

      {/* Distinct minimalist UI geometry per project */}
      <div className="relative z-10 mt-auto">
        {kind === "booking" && (
          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-2">
              <div className="h-8 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] flex items-center px-2">
                <div className="h-1.5 w-8 rounded bg-[var(--accent)]" />
              </div>
              <div className="h-8 rounded-md border border-[var(--border-strong)] bg-[var(--surface-solid)]/60" />
              <div className="h-8 rounded-md border border-[var(--border-strong)] bg-[var(--surface-solid)]/60" />
            </div>
            <div className="flex gap-2">
              <div className="h-2 w-1/3 rounded bg-[var(--border-strong)]" />
              <div className="h-2 w-1/4 rounded bg-[var(--accent)]/50" />
            </div>
          </div>
        )}

        {kind === "healthcare" && (
          <div className="grid grid-cols-12 gap-2 items-end">
            <div className="col-span-5 space-y-1.5">
              <div className="h-2.5 w-4/5 rounded bg-[var(--accent)]/80" />
              <div className="h-2 w-full rounded bg-[var(--border-strong)]" />
              <div className="h-2 w-2/3 rounded bg-[var(--border)]" />
            </div>
            <div className="col-span-7 flex items-end gap-1.5 h-12">
              {[42, 68, 54, 88, 62, 95].map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-sm transition-transform duration-300 group-hover:scale-y-105 origin-bottom ${
                    i === 3 || i === 5 ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {kind === "smarthome" && (
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full border border-[var(--accent)] bg-[var(--accent-soft)] flex items-center justify-center shrink-0">
              <div className="w-4 h-4 rounded-full bg-[var(--accent)] animate-pulse" />
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-[var(--accent)] to-[var(--border-strong)]" />
            <div className="space-y-1.5 w-28">
              <div className="h-4 rounded border border-[var(--border-strong)] bg-[var(--surface-solid)]/80" />
              <div className="h-4 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)]" />
            </div>
          </div>
        )}

        {kind === "export" && (
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="p-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-solid)]/70 space-y-1.5"
              >
                <div className={`h-6 rounded-sm ${i === 1 ? "bg-[var(--accent-soft)] border border-[var(--accent-border)]" : "bg-[var(--border)]"}`} />
                <div className="h-1.5 w-3/4 rounded bg-[var(--border-strong)]" />
              </div>
            ))}
          </div>
        )}

        {kind === "music" && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] shrink-0" />
            <div className="flex-1 flex items-center gap-1 h-9">
              {[28, 56, 84, 46, 92, 62, 74, 38, 66, 48, 80, 32].map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-full ${i % 3 === 0 ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {kind === "cms" && (
          <div className="flex gap-2 h-14">
            <div className="w-14 rounded-md border border-[var(--border-strong)] bg-[var(--surface-solid)]/70 p-1.5 space-y-1">
              <div className="h-1.5 rounded bg-[var(--accent)]" />
              <div className="h-1.5 rounded bg-[var(--border-strong)]" />
              <div className="h-1.5 rounded bg-[var(--border)]" />
            </div>
            <div className="flex-1 rounded-md border border-[var(--border-strong)] bg-[var(--surface-solid)]/70 p-2 space-y-1.5">
              <div className="h-2 w-1/2 rounded bg-[var(--border-strong)]" />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-5 rounded-sm bg-[var(--border)]" />
                <div className="h-5 rounded-sm bg-[var(--accent-soft)] border border-[var(--accent-border)]" />
              </div>
            </div>
          </div>
        )}

        {kind === "study" && (
          <svg viewBox="0 0 240 52" className="w-full h-12">
            <path
              d="M 4 42 Q 40 38, 68 24 T 132 22 T 194 12 L 236 8"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <path
              d="M 4 42 Q 40 38, 68 24 T 132 22 T 194 12 L 236 8 L 236 48 L 4 48 Z"
              fill="var(--accent)"
              fillOpacity="0.12"
            />
            {[68, 132, 194].map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={[24, 22, 12][i]}
                r="3.2"
                fill="var(--bg-elevated)"
                stroke="var(--accent)"
                strokeWidth="1.8"
              />
            ))}
          </svg>
        )}

        {kind === "assessment" && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 rounded-full bg-[var(--border)] overflow-hidden">
                <div className="h-full w-4/5 bg-[var(--accent)] rounded-full" />
              </div>
              <span className="font-mono text-[10px] text-[var(--accent)]">ms</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-7 rounded-md border ${
                    i === 2
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border-strong)] bg-[var(--surface-solid)]/60"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

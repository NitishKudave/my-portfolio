import type { ProjectSpec } from "@/data/portfolio";

interface ProjectSchematicSvgProps {
  project: ProjectSpec;
  compact?: boolean;
}

/** Crisp architectural topology diagram unique to each shipped system. */
export default function ProjectSchematicSvg({ project, compact = false }: ProjectSchematicSvgProps) {
  const { schematic, number, title } = project;

  return (
    <div
      className={`border border-[var(--rule)] bg-[var(--surface)] ${
        compact ? "p-3.5" : "p-5"
      }`}
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[var(--rule)] font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)]">
        <span>SYS // {number}</span>
        <span className="text-[var(--accent)] font-medium">{schematic.metricValue}</span>
      </div>

      {/* Bespoke geometric diagram SVG */}
      <svg
        viewBox="0 0 320 116"
        className="w-full h-auto text-[var(--ink)]"
        role="img"
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <pattern id={`grid-${project.id}-${compact ? "c" : "f"}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="320" height="116" fill={`url(#grid-${project.id}-${compact ? "c" : "f"})`} />

        {/* Architectural flow geometry varying per system type */}
        {schematic.kind === "router" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="14" y="40" width="64" height="36" strokeOpacity="0.65" />
            <line x1="78" y1="58" x2="118" y2="58" stroke="var(--accent)" strokeWidth="1.5" />
            <path d="M 118 58 L 146 24 L 222 24 M 118 58 L 222 58 M 118 58 L 146 92 L 222 92" strokeOpacity="0.55" />
            <rect x="222" y="12" width="84" height="22" strokeOpacity="0.65" />
            <rect x="222" y="47" width="84" height="22" stroke="var(--accent)" />
            <rect x="222" y="82" width="84" height="22" strokeOpacity="0.65" />
            <circle cx="118" cy="58" r="3.5" fill="var(--accent)" stroke="none" />
          </g>
        )}

        {schematic.kind === "sync" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="16" y="18" width="76" height="26" strokeOpacity="0.6" />
            <rect x="16" y="72" width="76" height="26" strokeOpacity="0.6" />
            <circle cx="164" cy="58" r="24" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="164" cy="58" r="34" strokeOpacity="0.22" strokeDasharray="3 3" />
            <line x1="92" y1="31" x2="138" y2="47" strokeOpacity="0.55" />
            <line x1="92" y1="85" x2="138" y2="69" strokeOpacity="0.55" />
            <line x1="188" y1="58" x2="226" y2="58" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="226" y="34" width="78" height="48" strokeOpacity="0.7" />
          </g>
        )}

        {schematic.kind === "pipeline" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="14" y="38" width="54" height="40" strokeOpacity="0.65" />
            <line x1="68" y1="58" x2="94" y2="58" stroke="var(--accent)" strokeWidth="1.5" />
            <polygon points="122,26 154,58 122,90 94,58" stroke="var(--accent)" />
            <line x1="154" y1="58" x2="180" y2="58" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="180" y="28" width="58" height="60" strokeOpacity="0.75" />
            <line x1="238" y1="58" x2="262" y2="58" strokeOpacity="0.6" />
            <rect x="262" y="38" width="44" height="40" stroke="var(--accent)" />
          </g>
        )}

        {schematic.kind === "storefront" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="14" y="22" width="82" height="72" strokeOpacity="0.65" />
            <line x1="14" y1="40" x2="96" y2="40" strokeOpacity="0.3" />
            <path d="M 96 46 L 136 46 M 136 70 L 96 70" stroke="var(--accent)" strokeWidth="1.4" />
            <rect x="136" y="28" width="72" height="60" stroke="var(--accent)" />
            <line x1="208" y1="58" x2="236" y2="58" strokeOpacity="0.6" />
            <rect x="236" y="22" width="70" height="72" strokeOpacity="0.65" />
          </g>
        )}

        {schematic.kind === "audio" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="18" y="24" width="60" height="68" rx="4" strokeOpacity="0.65" />
            <path d="M 102 58 L 112 36 L 122 76 L 132 28 L 142 84 L 152 44 L 162 66 L 172 58" stroke="var(--accent)" strokeWidth="1.5" />
            <line x1="78" y1="58" x2="102" y2="58" strokeOpacity="0.5" />
            <line x1="172" y1="58" x2="206" y2="58" strokeOpacity="0.5" />
            <rect x="206" y="26" width="96" height="26" strokeOpacity="0.6" />
            <rect x="206" y="64" width="96" height="26" stroke="var(--accent)" />
          </g>
        )}

        {schematic.kind === "vault" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="16" y="34" width="64" height="48" strokeOpacity="0.65" />
            <line x1="80" y1="58" x2="112" y2="58" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="112" y="20" width="92" height="76" stroke="var(--accent)" strokeDasharray="4 2" />
            <rect x="122" y="30" width="72" height="56" strokeOpacity="0.7" />
            <line x1="204" y1="58" x2="236" y2="58" strokeOpacity="0.6" />
            <ellipse cx="270" cy="40" rx="28" ry="8" strokeOpacity="0.7" />
            <path d="M 242 40 L 242 78 C 242 83 298 83 298 78 L 298 40" strokeOpacity="0.7" />
          </g>
        )}

        {schematic.kind === "telemetry" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <polyline points="20,84 62,68 104,74 146,42 188,52 230,26 296,34" stroke="var(--accent)" strokeWidth="1.6" />
            {[
              [62, 68],
              [146, 42],
              [230, 26],
              [296, 34],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3" fill="var(--surface)" stroke="var(--accent)" />
            ))}
            <line x1="20" y1="96" x2="296" y2="96" strokeOpacity="0.28" />
          </g>
        )}

        {schematic.kind === "timing" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="64" cy="58" r="28" strokeOpacity="0.65" />
            <line x1="64" y1="58" x2="80" y2="42" stroke="var(--accent)" strokeWidth="1.6" />
            <circle cx="64" cy="58" r="2.5" fill="var(--accent)" stroke="none" />
            <line x1="92" y1="58" x2="136" y2="58" stroke="var(--accent)" strokeDasharray="3 3" />
            <rect x="136" y="34" width="70" height="48" strokeOpacity="0.7" />
            <line x1="206" y1="58" x2="238" y2="58" strokeOpacity="0.6" />
            <rect x="238" y="34" width="66" height="48" stroke="var(--accent)" />
          </g>
        )}
      </svg>

      {/* Node Chain Caption */}
      <div className="mt-3 pt-2.5 border-t border-[var(--rule)] flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-[var(--ink-muted)]">
        {schematic.layers.map((layer, idx) => (
          <span key={layer} className="inline-flex items-center gap-1.5">
            <span>{layer}</span>
            {idx < schematic.layers.length - 1 && (
              <span className="text-[var(--accent)]">→</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

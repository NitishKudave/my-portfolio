"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { CAPABILITIES, PROJECTS } from "@/data/portfolio";

const layerOrder = ["Backend", "Frontend & Mobile", "Data", "Cloud & Ops"] as const;

export default function Skills() {
  const [selectedId, setSelectedId] = useState<string>(CAPABILITIES[1].id); // Default: Django & DRF

  const selectedCap = CAPABILITIES.find((c) => c.id === selectedId) ?? CAPABILITIES[0];
  const linkedProjects = PROJECTS.filter((p) => selectedCap.projectIds.includes(p.id));

  const inspectProject = (projectId: string) => {
    window.dispatchEvent(
      new CustomEvent("select-portfolio-project", { detail: { id: projectId } })
    );
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="skills" className="w-full border-b border-[var(--rule)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
        {/* Section Rail */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-[var(--rule)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-subtle)] mb-3">
              <span className="text-[var(--accent)] font-semibold mr-2">04</span> Capabilities Matrix
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)]">
              Tools Proven in <span className="font-editorial font-normal text-[var(--accent)]">Production</span>
            </h2>
          </div>

          <p className="font-mono text-xs text-[var(--ink-subtle)]">
            SELECT A LAYER TO TRACE SHIPPED SYSTEMS
          </p>
        </div>

        {/* Cross-Referenced Architectural Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Layered Capability Index */}
          <div className="lg:col-span-7 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {layerOrder.map((layer) => {
              const items = CAPABILITIES.filter((c) => c.layer === layer);
              return (
                <div key={layer} className="py-5 grid sm:grid-cols-12 gap-4 items-baseline">
                  <div className="sm:col-span-4 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-subtle)]">
                    {layer}
                  </div>
                  <div className="sm:col-span-8 flex flex-wrap gap-2">
                    {items.map((cap) => {
                      const active = cap.id === selectedCap.id;
                      return (
                        <button
                          key={cap.id}
                          type="button"
                          onClick={() => setSelectedId(cap.id)}
                          onMouseEnter={() => setSelectedId(cap.id)}
                          className={`px-3.5 py-2 border text-xs sm:text-sm font-display font-semibold transition-all cursor-pointer ${
                            active
                              ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                              : "bg-[var(--surface)] text-[var(--ink)] border-[var(--rule)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          }`}
                        >
                          {cap.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 Cols: Production Evidence Ledger */}
          <div className="lg:col-span-5 border border-[var(--rule)] bg-[var(--surface)] p-6 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCap.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--rule)] font-mono text-[10px] uppercase tracking-widest">
                  <span className="text-[var(--accent)] font-semibold">{selectedCap.layer}</span>
                  <span className="text-[var(--ink-subtle)]">{selectedCap.focus}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)] mb-3">
                  {selectedCap.name}
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-6">
                  {selectedCap.detail}
                </p>

                <div className="pt-4 border-t border-[var(--rule)]">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)] mb-3">
                    Shipped Using This Stack ({linkedProjects.length})
                  </p>
                  <div className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                    {linkedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => inspectProject(proj.id)}
                        className="w-full py-2.5 flex items-center justify-between gap-3 text-left group cursor-pointer"
                      >
                        <span className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                          <span className="font-mono text-xs text-[var(--ink-subtle)] mr-2">
                            {proj.number}
                          </span>
                          {proj.title}
                        </span>
                        <ArrowDownRight
                          size={14}
                          className="text-[var(--ink-subtle)] group-hover:text-[var(--accent)] shrink-0"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

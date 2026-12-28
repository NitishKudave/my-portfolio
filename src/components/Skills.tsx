"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES, PROJECTS } from "@/data/portfolio";
import TiltCard from "@/components/TiltCard";

const groups = ["Backend", "Frontend & Mobile", "Databases", "Cloud & DevOps"] as const;

export default function Skills() {
  const [selectedId, setSelectedId] = useState<string>(CAPABILITIES[1].id);
  const selected = CAPABILITIES.find((c) => c.id === selectedId) ?? CAPABILITIES[0];
  const linked = PROJECTS.filter((p) => selected.projectIds.includes(p.id));

  const openProject = (id: string) => {
    window.dispatchEvent(new CustomEvent("open-project-detail", { detail: { id } }));
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="skills" className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
          Skills
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
          Technical Stack
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)]">
          Select any technology to see the projects where it is used in production.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {groups.map((group) => {
            const items = CAPABILITIES.filter((c) => c.group === group);
            return (
              <TiltCard key={group} className="p-5 h-full" maxTilt={3.5}>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-subtle)] mb-3.5">
                  {group}
                </p>
                <div className="flex flex-col gap-2">
                  {items.map((item) => {
                    const active = item.id === selected.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        onMouseEnter={() => setSelectedId(item.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--on-accent)]"
                            : "bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent-border)]"
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </TiltCard>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <TiltCard className="p-6 sm:p-7" maxTilt={4}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[var(--border)] text-xs font-mono">
                  <span className="text-[var(--accent)]">{selected.group}</span>
                  <span className="text-[var(--text-subtle)]">{selected.role}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[var(--text)] mb-2">
                  {selected.name}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                  {selected.detail}
                </p>

                <div className="pt-4 border-t border-[var(--border)]">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-subtle)] mb-3">
                    Used in ({linked.length})
                  </p>
                  <div className="space-y-2">
                    {linked.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => openProject(proj.id)}
                        className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] hover:border-[var(--accent-border)] text-left group cursor-pointer transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors truncate">
                            {proj.title}
                          </p>
                          <p className="text-xs text-[var(--text-subtle)] truncate">
                            {proj.subtitle}
                          </p>
                        </div>
                        <ArrowUpRight
                          size={14}
                          className="text-[var(--text-subtle)] group-hover:text-[var(--accent)] shrink-0"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

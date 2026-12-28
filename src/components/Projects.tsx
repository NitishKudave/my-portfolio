"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Lock, Plus, Minus } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectSpec } from "@/data/portfolio";
import { GithubIcon } from "@/components/SocialIcons";
import ProjectSchematicSvg from "@/components/ProjectSchematicSvg";

type FilterOption = "All" | ProjectCategory;

const filterOptions: { id: FilterOption; count: number }[] = [
  { id: "All", count: PROJECTS.length },
  {
    id: "Web Systems",
    count: PROJECTS.filter((p) => p.category === "Web Systems").length,
  },
  {
    id: "AI & Cloud",
    count: PROJECTS.filter((p) => p.category === "AI & Cloud").length,
  },
  {
    id: "Mobile & Research",
    count: PROJECTS.filter((p) => p.category === "Mobile & Research").length,
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0].id);
  const [hoveredProject, setHoveredProject] = useState<ProjectSpec | null>(null);

  useEffect(() => {
    const onSelectProject = (e: Event) => {
      const detail = (e as CustomEvent<{ id?: string }>).detail;
      if (detail?.id) {
        setActiveFilter("All");
        setExpandedId(detail.id);
      }
    };
    window.addEventListener("select-portfolio-project", onSelectProject);
    return () => window.removeEventListener("select-portfolio-project", onSelectProject);
  }, []);

  const visible =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="relative w-full border-b border-[var(--rule)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
        {/* Header & Discipline Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--rule)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-subtle)] mb-3">
              <span className="text-[var(--accent)] font-semibold mr-2">02</span> Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)]">
              Systems &amp; Live <span className="font-editorial font-normal text-[var(--accent)]">Deployments</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterOptions.map((option) => {
              const active = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3 py-1.5 border text-xs font-mono transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                      : "bg-transparent text-[var(--ink-muted)] border-[var(--rule)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{option.id}</span>
                  <sup className={`ml-1 text-[9px] ${active ? "opacity-80" : "text-[var(--accent)]"}`}>
                    {String(option.count).padStart(2, "0")}
                  </sup>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Ledger + Floating Hover Blueprint (lg+) */}
        <div className="relative">
          {/* Desktop Floating Preview Window */}
          <AnimatePresence>
            {hoveredProject && hoveredProject.id !== expandedId && (
              <motion.div
                key={hoveredProject.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="pointer-events-none hidden xl:block fixed bottom-8 right-8 z-30 w-[340px] shadow-2xl"
              >
                <ProjectSchematicSvg project={hoveredProject} compact />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Column Labels */}
          <div className="hidden md:grid grid-cols-12 gap-4 py-3 border-b border-[var(--rule)] font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)]">
            <div className="col-span-1">No.</div>
            <div className="col-span-5">Project &amp; Scope</div>
            <div className="col-span-3">Primary Stack</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-right">Spec</div>
          </div>

          {/* Interactive Rows */}
          <div className="divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
            {visible.map((project) => {
              const isOpen = expandedId === project.id;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject((curr) => (curr?.id === project.id ? null : curr))}
                  className={`transition-colors ${
                    isOpen ? "bg-[var(--surface)]" : "hover:bg-[var(--surface-hover)]/65"
                  }`}
                >
                  {/* Summary Row Header */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : project.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setExpandedId(isOpen ? null : project.id);
                      }
                    }}
                    className="grid grid-cols-12 gap-3 md:gap-4 items-center py-5 sm:py-6 px-2 sm:px-3 cursor-pointer group"
                  >
                    <div className="col-span-2 md:col-span-1 font-mono text-xs text-[var(--ink-subtle)] tabular-nums">
                      /{project.number}
                    </div>

                    <div className="col-span-8 md:col-span-5 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] group-hover:translate-x-1.5 transition-all truncate">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[11px] text-[var(--ink-subtle)] mt-0.5 truncate">
                        {project.subtitle} · {project.year}
                      </p>
                    </div>

                    <div className="hidden md:flex col-span-3 flex-wrap gap-1.5">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] px-2 py-0.5 border border-[var(--rule)] text-[var(--ink-muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div
                      className="hidden md:flex col-span-2 items-center gap-2 font-mono text-[11px]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[var(--live)] hover:underline"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--live)]" />
                          <span>LIVE</span>
                          <ArrowUpRight size={12} />
                        </a>
                      ) : project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--accent)]"
                        >
                          <GithubIcon size={12} />
                          <span>REPO</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[var(--ink-subtle)]">
                          <Lock size={11} />
                          <span>PRIVATE</span>
                        </span>
                      )}
                    </div>

                    <div className="col-span-2 md:col-span-1 flex justify-end">
                      <span
                        className={`w-7 h-7 border flex items-center justify-center transition-colors ${
                          isOpen
                            ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)]"
                            : "border-[var(--rule)] text-[var(--ink-muted)] group-hover:border-[var(--rule-strong)] group-hover:text-[var(--ink)]"
                        }`}
                      >
                        {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Inline Case-Study Architecture Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-3 sm:px-5 pb-7 pt-2 border-t border-[var(--rule)] grid lg:grid-cols-12 gap-8 items-start">
                          <div className="lg:col-span-7 space-y-5 pt-2">
                            <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed">
                              {project.summary}
                            </p>

                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)] mb-2.5">
                                Architectural Decisions
                              </p>
                              <ul className="space-y-2">
                                {project.architecture.map((point) => (
                                  <li
                                    key={point}
                                    className="text-sm text-[var(--ink-muted)] flex items-start gap-2.5"
                                  >
                                    <span className="font-mono text-[var(--accent)] mt-0.5">—</span>
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[var(--rule)]">
                              <div className="flex flex-wrap gap-1.5">
                                {project.tech.map((t) => (
                                  <span
                                    key={t}
                                    className="font-mono text-[11px] px-2.5 py-1 bg-[var(--bg)] border border-[var(--rule)] text-[var(--ink-muted)]"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>

                              <div className="flex items-center gap-2.5">
                                {project.github && (
                                  <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="atelier-btn-outline py-2 px-3.5 text-[11px]"
                                  >
                                    <GithubIcon size={13} />
                                    <span>Source</span>
                                  </a>
                                )}
                                {project.live ? (
                                  <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="atelier-btn-solid py-2 px-3.5 text-[11px]"
                                  >
                                    <ExternalLink size={13} />
                                    <span>Visit Live</span>
                                  </a>
                                ) : !project.github ? (
                                  <a
                                    href="#contact"
                                    className="atelier-btn-outline py-2 px-3.5 text-[11px]"
                                  >
                                    <span>Request Architecture Walkthrough</span>
                                  </a>
                                ) : null}
                              </div>
                            </div>
                          </div>

                          <div className="lg:col-span-5 pt-2">
                            <ProjectSchematicSvg project={project} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

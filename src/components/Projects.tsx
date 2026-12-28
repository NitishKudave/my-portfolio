"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Lock, X, Layers } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectSpec } from "@/data/portfolio";
import TiltCard from "@/components/TiltCard";
import ProjectPreview from "@/components/ProjectPreview";
import { GithubIcon } from "@/components/SocialIcons";

type FilterKey = "All" | ProjectCategory;

const filters: FilterKey[] = ["All", "Web Apps", "Cloud & IoT", "Mobile & Research"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const [activeProject, setActiveProject] = useState<ProjectSpec | null>(null);

  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (!id) return;
      const found = PROJECTS.find((p) => p.id === id);
      if (found) {
        setActiveFilter("All");
        setActiveProject(found);
      }
    };
    window.addEventListener("open-project-detail", onSelect);
    return () => window.removeEventListener("open-project-detail", onSelect);
  }, []);

  const visible =
    activeFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
            Projects
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
            Selected Work
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)]">
            Web applications, cloud integrations, mobile apps, and research platforms I have built.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-[var(--on-accent)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] bg-[var(--surface)] border border-[var(--border)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterActive"
                    className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column 3D Tilt Project Grid */}
      <motion.div layout className="grid md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0.9, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="h-full"
            >
              <TiltCard
                onClick={() => setActiveProject(project)}
                className="p-5 h-full cursor-pointer group"
                maxTilt={4.5}
              >
                <div className="flex flex-col justify-between h-full gap-5">
                  <div className="space-y-4">
                    <ProjectPreview kind={project.previewKind} />

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="text-[var(--accent)]">{project.category}</span>
                        <span className="text-[var(--text-subtle)]">·</span>
                        <span className="text-[var(--text-subtle)]">{project.year}</span>
                        {project.live && (
                          <span className="inline-flex items-center gap-1 text-[var(--accent)] ml-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                            Live
                          </span>
                        )}
                      </div>

                      <div
                        className="flex items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-[var(--bg-elevated)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                            aria-label={`${project.title} GitHub repository`}
                            title="Source Code"
                          >
                            <GithubIcon size={14} />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-subtle)]">
                            <Lock size={10} /> Private
                          </span>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
                            aria-label={`Visit ${project.title} live`}
                            title="Live Site"
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors flex items-center gap-1.5">
                        <span>{project.title}</span>
                        <ArrowUpRight
                          size={16}
                          className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        />
                      </h3>
                      <p className="text-xs text-[var(--text-subtle)] mt-0.5">{project.subtitle}</p>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-3">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[var(--text-subtle)] group-hover:text-[var(--accent)] transition-colors">
                      Details
                    </span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-[var(--border-strong)] p-6 sm:p-7 shadow-2xl space-y-5"
              style={{ background: "var(--modal-bg)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[var(--accent)]">
                    {activeProject.category} · {activeProject.year}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[var(--text)] mt-1">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-[var(--text-subtle)]">{activeProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="p-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={17} />
                </button>
              </div>

              <ProjectPreview kind={activeProject.previewKind} />

              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {activeProject.summary}
              </p>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-subtle)] mb-2.5 flex items-center gap-2">
                  <Layers size={13} className="text-[var(--accent)]" />
                  Key Highlights
                </h4>
                <ul className="space-y-2">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="text-sm text-[var(--text)] flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  {activeProject.github && (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary text-xs py-2 px-3.5"
                    >
                      <GithubIcon size={14} /> GitHub
                    </a>
                  )}
                  {activeProject.live ? (
                    <a
                      href={activeProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary text-xs py-2 px-3.5"
                    >
                      <ExternalLink size={14} /> Live Site
                    </a>
                  ) : !activeProject.github ? (
                    <a
                      href="#contact"
                      onClick={() => setActiveProject(null)}
                      className="btn-primary text-xs py-2 px-3.5"
                    >
                      Ask for Demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  X,
  Lock,
  Layers,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/SpotlightCard";
import { GithubIcon } from "@/components/SocialIcons";

type ProjectFilter = "All" | "Live Web Apps" | "AI & Cloud" | "Mobile & Research";

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  filter: Exclude<ProjectFilter, "All">;
  tech: string[];
  desc: string;
  architecture: string[];
  github?: string;
  live?: string;
}

const filters: ProjectFilter[] = ["All", "Live Web Apps", "AI & Cloud", "Mobile & Research"];

const projects: ProjectItem[] = [
  {
    id: "orbinex",
    number: "01",
    title: "OrbinexGlobal Travel Platform",
    subtitle: "Luxury Multi-Modal Booking Suite",
    filter: "Live Web Apps",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Vercel"],
    desc: "Full-featured travel booking platform covering flights, hotels, buses, curated holidays, Umrah packages, visa assistance, and concierge requests.",
    architecture: [
      "Multi-vertical booking flows in Next.js App Router and TypeScript",
      "Modular search, itinerary & concierge workflow components",
      "Edge-cached production deployment on Vercel",
    ],
    github: "https://github.com/NitishKudave/orbinex-global-travel",
    live: "https://orbinex-global-travel.vercel.app",
  },
  {
    id: "oneasha",
    number: "02",
    title: "OneASHA Healthcare Platform",
    subtitle: "Unified Portal for ASHA Workers",
    filter: "Live Web Apps",
    tech: ["TypeScript", "Next.js", "React", "Vercel"],
    desc: "Unified healthcare coordination platform designed to streamline patient tracking, field health workflows, and community care reporting for ASHA workers.",
    architecture: [
      "Role-tailored field workflow interface optimized for mobile & tablet",
      "Structured patient status check-in and maternal health views",
      "Clean, accessible typography deployed on Vercel",
    ],
    github: "https://github.com/NitishKudave/oneasha",
    live: "https://oneasha.vercel.app",
  },
  {
    id: "ring-concierge",
    number: "03",
    title: "Ring Concierge AI",
    subtitle: "Amazon Developer Hackathon 2026",
    filter: "AI & Cloud",
    tech: ["AWS Bedrock", "Alexa+", "Ring API", "Cloud AI"],
    desc: "Autonomous Smart Home Ambient Gatekeeper bridging Ring doorbells, Alexa+, and AWS Bedrock reasoning to screen visitors and automate doorway responses.",
    architecture: [
      "Event-driven doorway triage pipeline backed by AWS Bedrock models",
      "Alexa+ conversational voice handoff and home policy rules",
      "Low-latency smart-home visitor verification architecture",
    ],
    github: "https://github.com/NitishKudave/ring-concierge-ai",
  },
  {
    id: "indian-export",
    number: "04",
    title: "Indian Export B2B Platform",
    subtitle: "Next.js + Django Agricultural Trade",
    filter: "Live Web Apps",
    tech: ["Next.js", "Django", "TypeScript", "Admin Panel"],
    desc: "B2B agricultural export platform for OrbinexGlobal pairing a Next.js catalog storefront with a Django backend and dedicated admin console.",
    architecture: [
      "Decoupled Next.js B2B frontend backed by Django REST APIs",
      "Custom admin panel for export catalog & buyer inquiry management",
      "Product specifications & trade compliance presentation",
    ],
    github: "https://github.com/NitishKudave/indian-export-b2b",
    live: "https://indian-export-b2b.vercel.app",
  },
  {
    id: "rajnify",
    number: "05",
    title: "RajNify Music Streaming App",
    subtitle: "Cross-Platform Flutter Audio Client",
    filter: "Mobile & Research",
    tech: ["Flutter", "Firebase", "REST APIs"],
    desc: "Cross-platform music streaming app featuring background audio playback, offline storage caching, and real-time track search.",
    architecture: [
      "Background audio service with lock-screen media controls",
      "Offline playlist caching and instant track search",
      "Firebase user sync with reactive Flutter state management",
    ],
    github: "https://github.com/NitishKudave/RajNify-App",
  },
  {
    id: "icmr-nitvar",
    number: "06",
    title: "ICMR NITVAR Institutional Website",
    subtitle: "Hardened CMS & Research Portal",
    filter: "Mobile & Research",
    tech: ["Django", "PostgreSQL", "Bootstrap"],
    desc: "Institutional web platform with a custom CMS, role-based access control (RBAC), and a dynamic administrative workflow dashboard.",
    architecture: [
      "Multi-role RBAC permission layer for research & editorial staff",
      "Normalized PostgreSQL schema with audit-ready Django admin",
      "CSRF protection, input sanitization, and hardened authentication",
    ],
  },
  {
    id: "amr-study",
    number: "07",
    title: "AMR Study Portal",
    subtitle: "Realtime Research & Telemetry Portal",
    filter: "AI & Cloud",
    tech: ["React.js", "Firebase", "Firestore", "Cloud Functions"],
    desc: "Interactive portal for Antimicrobial Resistance research with OAuth 2.0 authentication, real-time Firestore synchronization, and Google Cloud Functions.",
    architecture: [
      "OAuth 2.0 federated sign-in and granular researcher access rules",
      "Real-time Firestore listeners for multi-site study updates",
      "Serverless Cloud Functions for data validation and triggers",
    ],
  },
  {
    id: "iat-platform",
    number: "08",
    title: "IAT Platform",
    subtitle: "Millisecond-Precision Assessment Engine",
    filter: "Mobile & Research",
    tech: ["Django", "PostgreSQL", "Render"],
    desc: "Psychology research platform engineered with secure authentication, millisecond-accurate reaction timing capture, and 99.9% uptime backend APIs.",
    architecture: [
      "Sub-millisecond client stimulus timing synced to Django REST endpoints",
      "Transactional PostgreSQL storage for trial telemetry integrity",
      "Production deployment on Render with automated health monitoring",
    ],
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === "All" ? projects : projects.filter((p) => p.filter === activeFilter);

  return (
    <section id="projects" className="py-24 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="04"
        label="Selected Work"
        title="Projects & Live Deployments"
        subtitle="Public repositories from GitHub and production systems built for web, mobile, and cloud."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {filters.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? "text-white font-semibold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border-subtle)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="projectFilterPill"
                  className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          );
        })}
      </div>

      {/* Clean Grid */}
      <motion.div layout className="grid md:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
            >
              <SpotlightCard
                onClick={() => setActiveProject(project)}
                className="p-6 h-full cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  {/* Clean Meta Bar */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {project.number}
                      </span>
                      <span className="text-[var(--border-strong)]">/</span>
                      <span className="text-xs font-mono text-[var(--accent)]">
                        {project.filter}
                      </span>
                      {project.live && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--status-green)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-green)]" />
                          Live
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors"
                          aria-label={`${project.title} GitHub`}
                          title="GitHub Repository"
                        >
                          <GithubIcon size={15} />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono text-[var(--text-muted)] bg-[var(--surface-muted)] border border-[var(--border-subtle)]"
                          title="Private / Institutional Production Codebase"
                        >
                          <Lock size={10} /> Private
                        </span>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white bg-[var(--accent-soft)] border border-[var(--accent-border)] transition-colors"
                          aria-label={`${project.title} Live Site`}
                          title="Visit Live Site"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors flex items-center gap-1.5">
                    <span>{project.title}</span>
                    <ArrowUpRight
                      size={16}
                      className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </h3>
                  <p className="text-xs font-mono text-[var(--text-muted)] mt-1 mb-3">
                    {project.subtitle}
                  </p>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                    {project.desc}
                  </p>
                </div>

                {/* Stack Tags */}
                <div className="flex items-center justify-between gap-3 flex-wrap pt-4 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[var(--surface-muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                    Details →
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8 shadow-2xl"
              style={{ background: "var(--modal-bg)" }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-mono text-[var(--accent)]">
                    {activeProject.number} / {activeProject.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] cursor-pointer"
                  aria-label="Close project modal"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                {activeProject.desc}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3 flex items-center gap-2">
                  <Layers size={13} className="text-[var(--accent)]" />
                  Architecture Highlights
                </h4>
                <ul className="space-y-2">
                  {activeProject.architecture.map((point) => (
                    <li key={point} className="text-sm text-[var(--text-primary)] flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-[var(--accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--surface-muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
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
                      className="btn-accent text-xs py-2 px-3.5"
                    >
                      <ExternalLink size={14} /> Live Site
                    </a>
                  ) : !activeProject.github ? (
                    <a
                      href="#contact"
                      onClick={() => setActiveProject(null)}
                      className="btn-primary text-xs py-2 px-3.5"
                    >
                      Request Walkthrough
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

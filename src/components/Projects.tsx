"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  X,
  Lock,
  Disc3,
  ShieldCheck,
  Activity,
  Timer,
  Layers,
  Globe,
  Bot,
  Package,
  HeartPulse,
  Sparkles,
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
  accent: string;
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
    desc: "Full-featured luxury travel booking platform spanning flights, hotels, buses, curated holidays, Umrah packages, visa workflows, and concierge support.",
    architecture: [
      "Unified multi-vertical booking flows in Next.js App Router & TypeScript",
      "Modular search, itinerary & concierge request UX",
      "Edge-cached deployment on Vercel for sub-second load speed",
    ],
    github: "https://github.com/NitishKudave/orbinex-global-travel",
    live: "https://orbinex-global-travel.vercel.app",
    accent: "#f59e0b",
  },
  {
    id: "oneasha",
    number: "02",
    title: "OneASHA Healthcare Platform",
    subtitle: "Unified Portal for ASHA Workers",
    filter: "Live Web Apps",
    tech: ["TypeScript", "Next.js", "React", "Vercel"],
    desc: "Unified healthcare coordination platform designed to streamline patient tracking, field health workflows, and maternal/community care reporting for ASHA workers.",
    architecture: [
      "Role-tailored field workflow interface optimized for mobile & tablet",
      "Structured health record views for rapid patient status check-ins",
      "Production Next.js deployment with clean accessible typography",
    ],
    github: "https://github.com/NitishKudave/oneasha",
    live: "https://oneasha.vercel.app",
    accent: "#10b981",
  },
  {
    id: "ring-concierge",
    number: "03",
    title: "Ring Concierge AI",
    subtitle: "Amazon Developer Hackathon 2026",
    filter: "AI & Cloud",
    tech: ["AWS Bedrock", "Alexa+", "Ring API", "Cloud AI"],
    desc: "Autonomous Smart Home Ambient Gatekeeper bridging Ring doorbells, Alexa+, and AWS Bedrock reasoning to screen visitors and automate home responses.",
    architecture: [
      "Event-driven doorway triage pipeline backed by AWS Bedrock foundation models",
      "Alexa+ conversational voice handoff and ambient home policy rules",
      "Designed for low-latency smart-home security & visitor verification",
    ],
    github: "https://github.com/NitishKudave/ring-concierge-ai",
    accent: "#fb7185",
  },
  {
    id: "indian-export",
    number: "04",
    title: "Indian Export B2B Platform",
    subtitle: "Next.js + Django Agricultural Trade",
    filter: "Live Web Apps",
    tech: ["Next.js", "Django", "TypeScript", "Admin Panel"],
    desc: "B2B agricultural export platform for OrbinexGlobal pairing a high-converting Next.js catalog storefront with a Django backend and custom admin panel.",
    architecture: [
      "Decoupled Next.js B2B frontend backed by Django REST APIs",
      "Dedicated HTML/JS admin console for export catalog & buyer inquiries",
      "Product specs, trade compliance showcase, and fast Vercel edge delivery",
    ],
    github: "https://github.com/NitishKudave/indian-export-b2b",
    live: "https://indian-export-b2b.vercel.app",
    accent: "#fbbf24",
  },
  {
    id: "rajnify",
    number: "05",
    title: "RajNify Music Streaming App",
    subtitle: "Cross-Platform Flutter Audio Client",
    filter: "Mobile & Research",
    tech: ["Flutter", "Firebase", "REST APIs"],
    desc: "Cross-platform music streaming application with a dark, Spotify-inspired UI featuring background audio playback, offline caching, and instant real-time search.",
    architecture: [
      "Background audio playback service with lock-screen media controls",
      "Offline playlist caching and low-latency catalog search",
      "Firebase user sync with reactive Flutter state management",
    ],
    github: "https://github.com/NitishKudave/RajNify-App",
    accent: "#fb7185",
  },
  {
    id: "icmr-nitvar",
    number: "06",
    title: "ICMR NITVAR Institutional Website",
    subtitle: "Hardened CMS & Research Portal",
    filter: "Mobile & Research",
    tech: ["Django", "PostgreSQL", "Bootstrap"],
    desc: "Comprehensive institutional web platform with a custom CMS, strict role-based access control (RBAC), and a dynamic administrative workflow dashboard.",
    architecture: [
      "Multi-role RBAC permission layer for research & editorial teams",
      "Normalized PostgreSQL schema with audit-ready Django admin",
      "OWASP-aligned CSRF protection, sanitization, and hardened auth",
    ],
    accent: "#f59e0b",
  },
  {
    id: "amr-study",
    number: "07",
    title: "AMR Study Portal",
    subtitle: "Realtime Research & Telemetry Platform",
    filter: "AI & Cloud",
    tech: ["React.js", "Firebase", "Firestore", "Cloud Functions"],
    desc: "Interactive portal for Antimicrobial Resistance research equipped with OAuth 2.0 authentication, real-time Firestore synchronization, and Google Cloud Functions.",
    architecture: [
      "OAuth 2.0 federated sign-in and granular researcher access rules",
      "Real-time Firestore listeners for multi-site study updates",
      "Serverless Cloud Functions for validation & automated triggers",
    ],
    accent: "#10b981",
  },
  {
    id: "iat-platform",
    number: "08",
    title: "IAT Platform",
    subtitle: "Millisecond-Precision Assessment Engine",
    filter: "Mobile & Research",
    tech: ["Django", "PostgreSQL", "Render"],
    desc: "Production psychology research platform engineered with secure authentication, millisecond-accurate timing capture, and 99.9% uptime backend APIs.",
    architecture: [
      "Sub-millisecond client stimulus timing synced to Django REST endpoints",
      "Transactional PostgreSQL storage for trial telemetry integrity",
      "Production deployment on Render with automated health monitoring",
    ],
    accent: "#fb7185",
  },
];

function ProjectPreviewBanner({ project }: { project: ProjectItem }) {
  const iconMap: Record<string, React.ReactNode> = {
    orbinex: <Globe size={20} />,
    oneasha: <HeartPulse size={20} />,
    "ring-concierge": <Bot size={20} />,
    "indian-export": <Package size={20} />,
    rajnify: <Disc3 size={20} />,
    "icmr-nitvar": <ShieldCheck size={20} />,
    "amr-study": <Activity size={20} />,
    "iat-platform": <Timer size={20} />,
  };

  return (
    <div
      className="h-28 rounded-xl border border-[var(--border-subtle)] p-4 flex items-center justify-between overflow-hidden relative"
      style={{
        background: `linear-gradient(135deg, ${project.accent}1f 0%, rgba(20,19,25,0.88) 70%)`,
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: `${project.accent}26`,
            color: project.accent,
            border: `1px solid ${project.accent}55`,
          }}
        >
          {iconMap[project.id] ?? <Sparkles size={20} />}
        </div>
        <div>
          <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: project.accent }}>
            {project.filter}
          </div>
          <div className="text-sm font-bold text-white line-clamp-1">{project.subtitle}</div>
        </div>
      </div>

      {project.live ? (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE
        </span>
      ) : (
        <span className="text-2xl font-black font-mono opacity-20 text-white shrink-0">
          {project.number}
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === "All" ? projects : projects.filter((p) => p.filter === activeFilter);

  return (
    <section id="projects" className="py-28 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="04"
        label="Featured Work"
        title="Projects & Live Deployments"
        subtitle="Real shipped applications from my GitHub and production systems. Click any card for architecture details."
      />

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {filters.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? "text-[#14110b] font-bold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="projectFilterPill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 shadow-[0_8px_24px_rgba(245,158,11,0.35)]"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              whileHover={{ y: -4 }}
            >
              <SpotlightCard
                onClick={() => setActiveProject(project)}
                className="p-6 h-full cursor-pointer group"
              >
                <div className="flex flex-col h-full">
                  <ProjectPreviewBanner project={project} />

                  <div className="flex items-center justify-between mt-5 mb-2">
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      PROJECT {project.number}
                    </span>

                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all"
                          aria-label={`${project.title} GitHub repository`}
                          title="View on GitHub"
                        >
                          <GithubIcon size={15} />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono text-[var(--text-muted)] bg-[var(--surface-muted)] border border-[var(--border-subtle)]"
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
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--accent-emerald)] hover:text-white bg-emerald-500/12 hover:bg-emerald-500/30 border border-emerald-500/30 transition-all"
                          aria-label={`${project.title} live demo`}
                          title="Open Live App"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2.5 flex items-center gap-2 group-hover:text-[var(--accent-gold)] transition-colors">
                    <span>{project.title}</span>
                    <ArrowUpRight
                      size={16}
                      className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </h3>

                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed flex-grow mb-5">
                    {project.desc}
                  </p>

                  <div className="flex items-center justify-between gap-3 flex-wrap pt-4 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md border"
                          style={{
                            background: `${project.accent}14`,
                            color: project.accent,
                            borderColor: `${project.accent}30`,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-mono text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">
                      Case Study →
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
              style={{ background: "var(--modal-bg)" }}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span
                    className="text-xs font-mono uppercase tracking-wider"
                    style={{ color: activeProject.accent }}
                  >
                    Case Study {activeProject.number} • {activeProject.subtitle}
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

              <ProjectPreviewBanner project={activeProject} />

              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mt-5">
                {activeProject.desc}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3 flex items-center gap-2">
                  <Layers size={13} style={{ color: activeProject.accent }} />
                  Architecture Highlights
                </h4>
                <ul className="space-y-2">
                  {activeProject.architecture.map((point) => (
                    <li key={point} className="text-sm text-[var(--text-primary)] flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                        style={{ background: activeProject.accent }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-md border"
                      style={{
                        background: `${activeProject.accent}14`,
                        color: activeProject.accent,
                        borderColor: `${activeProject.accent}30`,
                      }}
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
                      className="glow-button inline-flex items-center gap-2 text-xs py-2 px-4"
                    >
                      <GithubIcon size={14} /> GitHub
                    </a>
                  )}
                  {activeProject.live ? (
                    <a
                      href={activeProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="glow-button-filled inline-flex items-center gap-2 text-xs py-2 px-4"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  ) : !activeProject.github ? (
                    <a
                      href="#contact"
                      onClick={() => setActiveProject(null)}
                      className="glow-button-filled text-xs py-2 px-4"
                    >
                      Request Walkthrough →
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

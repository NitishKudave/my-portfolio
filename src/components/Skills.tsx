"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Server, Cloud, Database } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/SpotlightCard";

type CategoryKey = "All" | "Backend" | "Frontend & Mobile" | "Database" | "Cloud & DevOps";

interface CapabilityItem {
  name: string;
  category: Exclude<CategoryKey, "All">;
  focus: string;
  detail: string;
}

const categories: CategoryKey[] = [
  "All",
  "Backend",
  "Frontend & Mobile",
  "Database",
  "Cloud & DevOps",
];

const capabilities: CapabilityItem[] = [
  {
    name: "Python",
    category: "Backend",
    focus: "Core Backend & Scripting",
    detail: "Production services, automation scripts, data pipelines, and secure web backends.",
  },
  {
    name: "Django & DRF",
    category: "Backend",
    focus: "Web & REST APIs",
    detail: "Custom RBAC, ORM optimization, institutional CMS platforms, and API security.",
  },
  {
    name: "REST APIs & Auth",
    category: "Backend",
    focus: "Integration & Security",
    detail: "OAuth 2.0, JWT sessions, rate limiting, and high-uptime endpoint architecture.",
  },
  {
    name: "React.js & Next.js",
    category: "Frontend & Mobile",
    focus: "App Router & TypeScript",
    detail: "Server Components, SEO-optimized SSR, responsive UI systems, and Framer Motion.",
  },
  {
    name: "Flutter",
    category: "Frontend & Mobile",
    focus: "Cross-Platform Mobile",
    detail: "Android & iOS apps with background audio services, offline caching, and state sync.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend & Mobile",
    focus: "Design Systems",
    detail: "Accessible, responsive component libraries with light/dark theme support.",
  },
  {
    name: "PostgreSQL",
    category: "Database",
    focus: "Relational Data",
    detail: "Normalized schemas, transactional integrity, indexing, and production backups.",
  },
  {
    name: "MySQL & Firebase",
    category: "Database",
    focus: "SQL & Realtime Sync",
    detail: "Firestore real-time listeners, Cloud Functions, and hybrid relational storage.",
  },
  {
    name: "AWS & Bedrock",
    category: "Cloud & DevOps",
    focus: "Cloud & AI Infra",
    detail: "EC2, S3, AWS Bedrock AI workflows, and scalable web service hosting.",
  },
  {
    name: "Docker & CI/CD",
    category: "Cloud & DevOps",
    focus: "Deployment & Linux",
    detail: "Containerized builds, GitHub Actions, Vercel, Render, and Linux server ops.",
  },
];

const iconForCategory = (category: CapabilityItem["category"]) => {
  switch (category) {
    case "Backend":
      return <Server size={16} />;
    case "Frontend & Mobile":
      return <Code2 size={16} />;
    case "Database":
      return <Database size={16} />;
    case "Cloud & DevOps":
      return <Cloud size={16} />;
  }
};

export default function Skills() {
  const [selected, setSelected] = useState<CategoryKey>("All");

  const visible =
    selected === "All" ? capabilities : capabilities.filter((c) => c.category === selected);

  return (
    <section id="skills" className="py-24 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="02"
        label="Capabilities"
        title="Technical Stack & Focus"
        subtitle="Tools I use in production across backend engineering, interfaces, databases, and cloud delivery."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? "text-white font-semibold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border-subtle)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skillFilterPill"
                  className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Capability Grid (no fake % progress bars) */}
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {visible.map((item, idx) => (
            <motion.div
              key={item.name}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, delay: idx * 0.02 }}
            >
              <SpotlightCard className="p-5 h-full">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 rounded-md">
                    {iconForCategory(item.category)}
                    {item.category}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {item.focus}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1.5">{item.name}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.detail}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

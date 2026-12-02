"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Server, Cloud, Database, Sparkles } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/SpotlightCard";

type CategoryKey = "All" | "Frontend" | "Backend" | "Database" | "DevOps";

interface SkillItem {
  name: string;
  level: number;
  category: Exclude<CategoryKey, "All">;
  color: string;
  tag: string;
}

const categories: { key: CategoryKey; icon: React.ReactNode }[] = [
  { key: "All", icon: <Sparkles size={14} /> },
  { key: "Frontend", icon: <Code2 size={14} /> },
  { key: "Backend", icon: <Server size={14} /> },
  { key: "Database", icon: <Database size={14} /> },
  { key: "DevOps", icon: <Cloud size={14} /> },
];

const skillsList: SkillItem[] = [
  { name: "Python", level: 95, category: "Backend", color: "#f59e0b", tag: "Core Language" },
  { name: "Django / DRF", level: 92, category: "Backend", color: "#f59e0b", tag: "Web & RBAC" },
  { name: "React.js", level: 90, category: "Frontend", color: "#fb7185", tag: "SPA Architecture" },
  { name: "REST APIs", level: 90, category: "Backend", color: "#f59e0b", tag: "Auth & Scale" },
  { name: "PostgreSQL", level: 88, category: "Database", color: "#10b981", tag: "Relational SQL" },
  { name: "Next.js", level: 85, category: "Frontend", color: "#fb7185", tag: "SSR / App Router" },
  { name: "MySQL", level: 85, category: "Database", color: "#10b981", tag: "Schema & Tuning" },
  { name: "Linux / CI-CD", level: 85, category: "DevOps", color: "#fbbf24", tag: "Automation" },
  { name: "Firebase", level: 82, category: "Database", color: "#10b981", tag: "Realtime & Auth" },
  { name: "Flutter", level: 80, category: "Frontend", color: "#fb7185", tag: "iOS & Android" },
  { name: "AWS", level: 80, category: "DevOps", color: "#fbbf24", tag: "Bedrock & Cloud" },
  { name: "Docker", level: 78, category: "DevOps", color: "#fbbf24", tag: "Containers" },
];

export default function Skills() {
  const [selected, setSelected] = useState<CategoryKey>("All");

  const visibleSkills =
    selected === "All" ? skillsList : skillsList.filter((s) => s.category === selected);

  return (
    <section id="skills" className="py-28 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="02"
        label="Technical Skills"
        title="Interactive Tech Matrix"
        subtitle="Filter by stack layer to inspect proficiency across backend engineering, modern UI, databases, and cloud delivery."
      />

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((cat) => {
          const active = selected === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelected(cat.key)}
              className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? "text-[#14110b] font-bold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skillFilterPill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 shadow-[0_8px_24px_rgba(245,158,11,0.35)]"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {cat.icon}
                {cat.key}
              </span>
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {visibleSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3, delay: idx * 0.025 }}
              whileHover={{ y: -3 }}
            >
              <SpotlightCard className="p-5 h-full">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span
                      className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md border"
                      style={{
                        color: skill.color,
                        background: `${skill.color}16`,
                        borderColor: `${skill.color}32`,
                      }}
                    >
                      {skill.category}
                    </span>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mt-2">{skill.name}</h3>
                    <p className="text-xs text-[var(--text-muted)] font-mono">{skill.tag}</p>
                  </div>

                  {/* SVG Radial Mastery Ring */}
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
                      <circle
                        cx="22"
                        cy="22"
                        r="18"
                        fill="none"
                        stroke="var(--border-subtle)"
                        strokeWidth="3.5"
                      />
                      <motion.circle
                        cx="22"
                        cy="22"
                        r="18"
                        fill="none"
                        stroke={skill.color}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray={113.1}
                        initial={{ strokeDashoffset: 113.1 }}
                        whileInView={{
                          strokeDashoffset: 113.1 - (113.1 * skill.level) / 100,
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 + idx * 0.03, ease: "easeOut" }}
                      />
                    </svg>
                    <span className="absolute text-[11px] font-mono font-semibold text-[var(--text-primary)]">
                      {skill.level}%
                    </span>
                  </div>
                </div>

                {/* Linear Glow Meter */}
                <div className="w-full h-1.5 rounded-full bg-[var(--surface-muted)] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.15 + idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)`,
                      boxShadow: `0 0 10px ${skill.color}55`,
                    }}
                  />
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

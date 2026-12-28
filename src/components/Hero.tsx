"use client";

import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Mail, Move3d } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const quickMetrics = [
  { figure: "3+", label: "Years Experience" },
  { figure: "1,000+", label: "Users Served" },
  { figure: "8", label: "Key Projects" },
  { figure: "99.9%", label: "API Uptime" },
];

export default function Hero() {
  const handleStageDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    window.dispatchEvent(
      new CustomEvent("spatial-drag-start", {
        detail: { clientX: e.clientX, clientY: e.clientY },
      })
    );
  };

  return (
    <section className="relative z-10 w-full min-h-[100svh] flex flex-col justify-center">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Crisp Typography & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0.9, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] backdrop-blur-md text-xs text-[var(--text-muted)]"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>Available for work · {PROFILE.location}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.92, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display font-bold tracking-[-0.035em] leading-[1.03] text-[clamp(2.6rem,5.4vw,4.7rem)] text-[var(--text)]">
                {PROFILE.name}
              </h1>
              <p className="mt-3 text-xl sm:text-2xl font-display font-medium text-[var(--accent)]">
                {PROFILE.role}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0.9, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-xl"
            >
              I build fast, reliable web platforms, backend APIs, and cross-platform mobile apps
              using Python, Django, React, Next.js, and Flutter, hosted cleanly on AWS and Vercel.
            </motion.p>

            <motion.div
              initial={{ opacity: 0.9, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a href="#projects" className="btn-primary">
                <span>View Projects</span>
                <ArrowUpRight size={16} />
              </a>
              <a href={PROFILE.cvPath} download className="btn-secondary">
                <ArrowDownToLine size={15} />
                <span>Download CV</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail size={15} />
                <span>Contact</span>
              </a>
            </motion.div>

            {/* Quick Socials & Metrics Strip */}
            <div className="pt-6 border-t border-[var(--border)] flex flex-col gap-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {quickMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)] tabular-nums">
                      {m.figure}
                    </div>
                    <div className="text-xs text-[var(--text-subtle)] mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[var(--text-muted)]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[var(--text)] transition-colors"
                >
                  <GithubIcon size={14} />
                  <span>github.com/NitishKudave</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
                >
                  <LinkedinIcon size={14} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Open Interactive 3D Drag Zone over WebGL Sculpture */}
          <div className="lg:col-span-6 hidden lg:flex flex-col items-center justify-end h-[460px] xl:h-[520px] relative">
            <div
              onPointerDown={handleStageDragStart}
              role="region"
              aria-label="Interactive 3D sculpture stage. Drag to rotate."
              className="w-full h-full cursor-grab active:cursor-grabbing select-none"
            />
            <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md text-[11px] font-mono text-[var(--text-muted)]">
              <Move3d size={13} className="text-[var(--accent)]" />
              <span>Drag to rotate 3D sculpture</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

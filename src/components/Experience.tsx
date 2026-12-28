"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import TiltCard from "@/components/TiltCard";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section id="experience" className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
          Experience
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
          Work History
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)]">
          Three roles across full-stack web apps, Django backend platforms, and cloud deployment.
        </p>
      </div>

      <div ref={containerRef} className="relative pl-6 sm:pl-10">
        <div className="absolute left-2 sm:left-3 top-3 bottom-3 w-px bg-[var(--border)]" />
        <motion.div
          style={{ scaleY }}
          className="absolute left-2 sm:left-3 top-3 bottom-3 w-[2px] origin-top bg-[var(--accent)]"
        />

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0.92, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative"
            >
              <span
                className={`absolute -left-[22px] sm:-left-[34px] top-8 w-3 h-3 rounded-full border-2 bg-[var(--bg)] ${
                  exp.current ? "border-[var(--accent)]" : "border-[var(--border-strong)]"
                }`}
              />

              <TiltCard className="p-6 sm:p-8" maxTilt={3}>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)]">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[var(--accent)] mt-1">{exp.company}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-subtle)]">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)]">
                      <Calendar size={12} />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed mb-4">
                  {exp.summary}
                </p>

                <ul className="space-y-2 mb-5">
                  {exp.points.map((point) => (
                    <li key={point} className="text-sm text-[var(--text)] flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-[var(--accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

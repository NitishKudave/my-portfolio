"use client";

import { motion } from "framer-motion";
import { EXPERIENCES } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="w-full border-b border-[var(--rule)] bg-[var(--bg-alt)]/55">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
        {/* Section Rail */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-2 border-b border-[var(--rule)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-subtle)] mb-3">
              <span className="text-[var(--accent)] font-semibold mr-2">03</span> Work History
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)]">
              Engineering <span className="font-editorial font-normal text-[var(--accent)]">Tenure</span>
            </h2>
          </div>

          <p className="font-mono text-xs text-[var(--ink-subtle)]">
            2020 — PRESENT · FULL-STACK &amp; CLOUD DELIVERY
          </p>
        </div>

        {/* Chronological Architectural Rows */}
        <div className="divide-y divide-[var(--rule)]">
          {EXPERIENCES.map((exp, i) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0.92, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="py-10 sm:py-12 grid lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Rail: Period & Index */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--ink-subtle)]">
                  <span className="text-[var(--accent)] font-semibold">/{exp.index}</span>
                  <span>·</span>
                  <span>{exp.period}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight text-[var(--ink)]">
                  {exp.company}
                </h3>

                <div className="flex items-center gap-2.5 flex-wrap pt-1">
                  <span className="font-mono text-xs text-[var(--ink-muted)]">{exp.role}</span>
                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[var(--live)]/40 text-[var(--live)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--live)]" />
                      Active
                    </span>
                  )}
                </div>
              </div>

              {/* Right Details: Narrative, Deliverables, Stack */}
              <div className="lg:col-span-8 space-y-5">
                <p className="text-base text-[var(--ink)] leading-relaxed">{exp.summary}</p>

                <ul className="space-y-2 border-l border-[var(--rule-strong)] pl-4">
                  {exp.deliverables.map((item) => (
                    <li key={item} className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 bg-[var(--surface)] border border-[var(--rule)] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

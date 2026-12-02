"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/SpotlightCard";

const experiences = [
  {
    role: "Web Developer",
    company: "Raygain Technologies",
    date: "June 2023 – Present",
    current: true,
    desc: "Developing and deploying full-stack web and mobile products using Python/Django, React.js, Next.js, and Flutter, with automated CI/CD deployments on AWS and Render.",
    highlights: ["Python / Django", "React.js", "Flutter", "AWS", "CI/CD"],
  },
  {
    role: "Python Developer",
    company: "Globe Minds Technologies",
    date: "May 2021 – June 2023",
    current: false,
    desc: "Built and maintained multiple Django-based applications serving 1,000+ users. Implemented web security best practices, access controls, and data visualization views.",
    highlights: ["Django", "1,000+ Users", "Security", "Data Visualization"],
  },
  {
    role: "Python Developer Intern",
    company: "Sagveek Technologies",
    date: "May 2020 – April 2021",
    current: false,
    desc: "Completed 6 months of structured training followed by a 6-month internship building foundational backend services and web tooling in Python.",
    highlights: ["Python", "Backend Engineering", "Training", "Web Dev"],
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section id="experience" className="py-24 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="03"
        label="Experience"
        title="Work History"
        subtitle="Three roles across full-stack product delivery, backend engineering, and cloud operations."
      />

      <div ref={containerRef} className="relative pl-6 sm:pl-9">
        <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-[var(--border-subtle)]" />
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] origin-top bg-[var(--accent)]"
        />

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative"
            >
              <div
                className={`absolute -left-[21px] sm:-left-[29px] top-7 w-3 h-3 rounded-full border-2 bg-[var(--bg)] ${
                  exp.current ? "border-[var(--status-green)]" : "border-[var(--accent)]"
                }`}
              />

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 text-[var(--status-green)] border border-emerald-500/20">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[var(--accent)] mt-0.5">{exp.company}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)] text-xs font-mono bg-[var(--surface-muted)] border border-[var(--border-subtle)] px-3 py-1 rounded-md">
                    <Calendar size={12} />
                    {exp.date}
                  </span>
                </div>

                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">{exp.desc}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--surface-muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

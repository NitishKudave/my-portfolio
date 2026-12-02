"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/SpotlightCard";

const experiences = [
  {
    role: "Web Developer",
    company: "Raygain Technologies",
    date: "June 2023 – Present",
    current: true,
    desc: "Developed and deployed secure full-stack applications using Python/Django, React.js, and Flutter. Deployed on AWS and Render with automated CI/CD pipelines.",
    highlights: ["Python/Django", "React.js", "Flutter", "AWS", "CI/CD"],
    accent: "#f59e0b",
  },
  {
    role: "Python Developer",
    company: "Globe Minds Technologies",
    date: "May 2021 – June 2023",
    current: false,
    desc: "Developed multiple Django-based applications serving 1000+ users. Applied web security best practices and interactive data visualization techniques.",
    highlights: ["Django", "1000+ Users", "Web Security", "Data Visualization"],
    accent: "#fb7185",
  },
  {
    role: "Python Developer Intern",
    company: "Sagveek Technologies",
    date: "May 2020 – April 2021",
    current: false,
    desc: "Completed 6 months of structured training followed by a 6-month internship, building core backend engineering skills in Python and web development.",
    highlights: ["Python", "Backend Engineering", "Training", "Web Dev"],
    accent: "#10b981",
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <section id="experience" className="py-28 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="03"
        label="Experience"
        title="Career Timeline"
        subtitle="3+ years shipping production backends, user-facing interfaces, and cloud deployments."
      />

      <div ref={containerRef} className="relative max-w-4xl mx-auto pl-7 sm:pl-10">
        {/* Track */}
        <div className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] bg-[var(--border-subtle)] rounded-full" />

        {/* Scroll-Drawn Beam */}
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-amber-400 via-rose-400 to-emerald-400 shadow-[0_0_14px_rgba(245,158,11,0.55)]"
        />

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div
                className="absolute -left-[25px] sm:-left-[31px] top-7 w-4 h-4 rounded-full bg-[var(--bg)] border-2 flex items-center justify-center z-10"
                style={{
                  borderColor: exp.accent,
                  boxShadow: `0 0 14px ${exp.accent}88`,
                }}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${exp.current ? "animate-ping" : ""}`}
                  style={{ background: exp.accent }}
                />
              </div>

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3.5">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
                        <Briefcase size={16} style={{ color: exp.accent }} />
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-[var(--accent-emerald)] border border-emerald-500/30">
                          <CheckCircle2 size={11} /> Current
                        </span>
                      )}
                    </div>
                    <h4 className="font-semibold mt-1 text-sm sm:text-base" style={{ color: exp.accent }}>
                      {exp.company}
                    </h4>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] text-xs font-mono bg-[var(--surface-muted)] border border-[var(--border-subtle)] px-3 py-1.5 rounded-full">
                    <Calendar size={12} className="text-[var(--accent-gold)]" />
                    {exp.date}
                  </span>
                </div>

                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">{exp.desc}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md border"
                      style={{
                        background: `${exp.accent}14`,
                        color: exp.accent,
                        borderColor: `${exp.accent}30`,
                      }}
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

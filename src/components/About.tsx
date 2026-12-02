"use client";

import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Copy, Check } from "lucide-react";
import studioImg from "@/assets/studio-3d.jpg";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/SpotlightCard";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const bioTabs = [
  {
    id: "story",
    label: "Overview",
    paragraphs: [
      "I'm a Full Stack Developer based in Pune with over 3 years of experience building production web applications, backend APIs, and cross-platform mobile apps.",
      "My daily stack pairs Python & Django REST Framework on the backend with TypeScript, React, Next.js, and Flutter on the client — backed by PostgreSQL, Docker, and AWS.",
    ],
  },
  {
    id: "recruiter",
    label: "For Hiring Teams",
    paragraphs: [
      "Currently Web Developer at Raygain Technologies, following 2+ years as a Python Developer at Globe Minds Technologies building Django platforms for 1,000+ users.",
      "Experienced owning full delivery lifecycles from database schema design and role-based access control (RBAC) to frontend performance and CI/CD deployment.",
    ],
  },
  {
    id: "architecture",
    label: "How I Build",
    paragraphs: [
      "I prioritize clean API contracts, strict authentication (OAuth 2.0, RBAC, CSRF/input hardening), and predictable state management over unnecessary complexity.",
      "Whether shipping a B2B agricultural export catalog, a healthcare coordination portal, or an AWS Bedrock smart-home assistant, reliability comes first.",
    ],
  },
] as const;

const stats = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 12, suffix: "+", label: "Public & Prod Repos" },
  { value: 1000, suffix: "+", label: "Active App Users" },
  { value: 99, suffix: "%", label: "API Reliability" },
];

export default function About() {
  const [activeBio, setActiveBio] = useState<(typeof bioTabs)[number]["id"]>("story");
  const [copied, setCopied] = useState(false);

  const currentBio = bioTabs.find((t) => t.id === activeBio) ?? bioTabs[0];

  const copyEmail = () => {
    navigator.clipboard?.writeText("nitishkudave111@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="py-24 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="01"
        label="About"
        title="Engineering with Clarity & Reliability"
        subtitle="Full-stack development focused on clean architecture, secure backends, and responsive interfaces."
      />

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Narrative + Perspective Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <SpotlightCard className="p-7 sm:p-8 h-full flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] mb-6">
                {bioTabs.map((tab) => {
                  const active = tab.id === activeBio;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveBio(tab.id)}
                      className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "text-[var(--text-primary)] font-semibold"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="aboutBioTab"
                          className="absolute inset-0 rounded-md bg-[var(--modal-bg)] border border-[var(--border-subtle)] shadow-sm"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBio.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 min-h-[140px]"
                >
                  <p className="text-[var(--text-primary)] leading-relaxed text-base sm:text-[1.04rem]">
                    {currentBio.paragraphs[0]}
                  </p>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-[0.95rem]">
                    {currentBio.paragraphs[1]}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono text-[var(--text-muted)]">
                nitishkudave111@gmail.com
              </span>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface-muted)] hover:border-[var(--border-strong)] border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-[var(--status-green)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-[var(--text-muted)]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right: Bright Pastel 3D Workstation Artwork */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="p-2.5 h-full">
            <div
              className="relative h-full min-h-[260px] rounded-xl overflow-hidden group"
              style={{ background: "var(--stage-bg)" }}
            >
              <Image
                src={studioImg}
                alt="3D Isometric Developer Workstation"
                placeholder="blur"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-blue-200">
                    Workstation
                  </p>
                  <p className="text-sm font-semibold text-white">Full-Stack &amp; Cloud Environment</p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Bottom: Clean Metrics Strip */}
        <div className="lg:col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <SpotlightCard className="p-5 sm:p-6">
                <div className="text-3xl sm:text-4xl font-bold font-display text-[var(--text-primary)] tracking-tight">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-xs font-mono text-[var(--text-muted)] mt-1">{stat.label}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

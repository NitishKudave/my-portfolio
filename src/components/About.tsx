"use client";

import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Shield, Zap, Layers, CloudCog, Copy, Check } from "lucide-react";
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
    const duration = 1500;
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
    label: "Story",
    paragraphs: [
      "I'm a results-driven Full Stack Developer with 3+ years of experience crafting secure, scalable web platforms and mobile applications across Python, Django, React.js, Next.js, and Flutter.",
      "From high-security institutional portals and B2B export marketplaces to AI smart-home gatekeepers and cross-platform streaming apps, I love turning complex workflows into clean, reliable software.",
    ],
  },
  {
    id: "recruiter",
    label: "Recruiter TL;DR",
    paragraphs: [
      "Currently Web Developer at Raygain Technologies (Pune), with prior Python/Django experience serving 1,000+ active users at Globe Minds Technologies.",
      "Strongest fit for Full Stack Engineer, Python/Django Backend, or Next.js/React product roles where security (RBAC, OAuth 2.0), API reliability (99.9% uptime), and cloud shipping (AWS, Docker, CI/CD) matter.",
    ],
  },
  {
    id: "architecture",
    label: "Architecture DNA",
    paragraphs: [
      "Backend-first rigor paired with modern frontend motion: Django REST Framework + PostgreSQL schemas, Next.js App Router + TypeScript UIs, and Flutter native builds.",
      "Automated deployments on AWS, Vercel, and Render backed by structured error handling, strict access control, and fast query profiling.",
    ],
  },
] as const;

const stats = [
  { value: 3, suffix: "+", label: "Years Experience", accent: "text-[var(--accent-gold)]" },
  { value: 12, suffix: "+", label: "GitHub & Prod Apps", accent: "text-[var(--accent-coral)]" },
  { value: 5, suffix: "+", label: "Cloud Deployments", accent: "text-[var(--accent-emerald)]" },
  { value: 99, suffix: "%", label: "Uptime APIs", accent: "text-[var(--accent-gold)]" },
];

const pillars = [
  {
    icon: <Shield size={18} />,
    title: "Security-First Auth",
    desc: "RBAC, OAuth 2.0, and hardened Django & API access controls.",
    color: "#34d399",
  },
  {
    icon: <Zap size={18} />,
    title: "High-Uptime APIs",
    desc: "Fast RESTful architectures serving 1000+ active users reliably.",
    color: "#f59e0b",
  },
  {
    icon: <Layers size={18} />,
    title: "Web & Mobile Craft",
    desc: "Responsive Next.js / React apps and native-feel Flutter builds.",
    color: "#fb7185",
  },
  {
    icon: <CloudCog size={18} />,
    title: "Cloud & CI/CD",
    desc: "Automated Docker builds, AWS deployments, and Linux ops.",
    color: "#fbbf24",
  },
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
    <section id="about" className="py-28 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="01"
        label="About Me"
        title="Crafted for Scale & Precision"
        subtitle="Switch perspectives below or explore my workstation & engineering metrics."
      />

      {/* Asymmetric Bento Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Interactive Bio Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <SpotlightCard className="p-7 sm:p-8 h-full flex flex-col justify-between">
            <div>
              {/* Perspective Switcher Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--surface-muted)] border border-[var(--border-subtle)]">
                  {bioTabs.map((tab) => {
                    const active = tab.id === activeBio;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveBio(tab.id)}
                        className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                          active ? "text-[#14110b] font-bold" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="aboutBioTab"
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-rose-400"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)]">Pune • Full Stack</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBio.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4 min-h-[145px]"
                >
                  <p className="text-[var(--text-primary)] leading-relaxed text-base md:text-[1.03rem]">
                    {currentBio.paragraphs[0]}
                  </p>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-sm md:text-[0.95rem]">
                    {currentBio.paragraphs[1]}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-mono text-[var(--text-secondary)]">
                Direct email: <span className="text-[var(--text-primary)] font-semibold">nitishkudave111@gmail.com</span>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono bg-[var(--surface-muted)] hover:bg-amber-500/15 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-[var(--accent-emerald)]" />
                    <span className="text-[var(--accent-emerald)]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-[var(--accent-gold)]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right: 3D Isometric Developer Workstation Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="p-3 h-full bg-[#121116]">
            <div className="relative h-full min-h-[260px] rounded-xl overflow-hidden border border-white/10 group">
              <Image
                src={studioImg}
                alt="3D Isometric Full-Stack Developer Workstation"
                placeholder="blur"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300">
                    3D Workspace
                  </span>
                  <p className="text-sm font-bold text-white">Full-Stack &amp; Cloud Setup</p>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                  Online
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Middle: 4 Animated KPI Stat Cards */}
        <div className="lg:col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
            >
              <SpotlightCard className="p-6 h-full flex flex-col items-center justify-center text-center">
                <h3 className={`text-4xl md:text-5xl font-black font-display mb-1.5 ${stat.accent}`}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </h3>
                <p className="text-[var(--text-muted)] text-[11px] uppercase tracking-widest font-mono">
                  {stat.label}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Bottom: 4 Engineering Pillars */}
        <div className="lg:col-span-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 + i * 0.06 }}
              whileHover={{ y: -3 }}
            >
              <SpotlightCard className="p-5 h-full">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-3.5"
                  style={{
                    background: `${pillar.color}18`,
                    color: pillar.color,
                    border: `1px solid ${pillar.color}38`,
                  }}
                >
                  {pillar.icon}
                </div>
                <h4 className="text-sm font-bold text-[var(--text-primary)] mb-1">{pillar.title}</h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{pillar.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

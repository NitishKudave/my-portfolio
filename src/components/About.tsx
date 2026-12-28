"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Check, ArrowUpRight } from "lucide-react";
import { PRACTICE_LENSES, PROFILE, STATS } from "@/data/portfolio";

export default function About() {
  const [activeLens, setActiveLens] = useState<(typeof PRACTICE_LENSES)[number]["id"]>("overview");
  const [copied, setCopied] = useState(false);

  const lens = PRACTICE_LENSES.find((item) => item.id === activeLens) ?? PRACTICE_LENSES[0];

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="about" className="w-full border-b border-[var(--rule)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
        {/* Section Rail Label */}
        <div className="flex items-center justify-between pb-6 mb-10 border-b border-[var(--rule)] font-mono text-xs uppercase tracking-widest text-[var(--ink-subtle)]">
          <span>
            <span className="text-[var(--accent)] font-semibold mr-2">01</span> Practice &amp; Ethos
          </span>
          <span className="hidden sm:inline">Engineering Monograph</span>
        </div>

        {/* Broadsheet Two-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-0 border-b border-[var(--rule)] pb-14">
          {/* Left Rail: Oversized Serif Pull-Quote + Perspective Switcher */}
          <div className="lg:col-span-5 lg:pr-10 lg:border-r lg:border-[var(--rule)] flex flex-col justify-between gap-8">
            <blockquote className="font-editorial text-3xl sm:text-[2.35rem] leading-[1.16] text-[var(--ink)]">
              &ldquo;Software rarely breaks inside a single function&mdash;it breaks at the seams
              between database integrity, API contracts, and user clarity.&rdquo;
            </blockquote>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)] mb-3">
                Reader Lens
              </p>
              <div className="flex flex-wrap gap-5 border-b border-[var(--rule)]">
                {PRACTICE_LENSES.map((item) => {
                  const active = item.id === activeLens;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveLens(item.id)}
                      className={`relative pb-3 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                        active
                          ? "text-[var(--accent)] font-semibold"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="practiceLensUnderline"
                          className="absolute left-0 right-0 -bottom-px h-[2px] bg-[var(--accent)]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy + Quick Links */}
          <div className="lg:col-span-7 lg:pl-12 flex flex-col justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={lens.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)] leading-snug">
                  {lens.headline}
                </h2>
                <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                  {lens.paragraphs[0]}
                </p>
                <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                  {lens.paragraphs[1]}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {copied ? <Check size={14} className="text-[var(--live)]" /> : <Copy size={14} />}
                <span>{copied ? "Copied to clipboard" : PROFILE.email}</span>
              </button>

              <div className="flex items-center gap-5 font-mono text-xs">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Flush 4-Cell Editorial Metrics Ledger */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-[var(--rule)]">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0.92, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="p-6 sm:p-8 border-r border-b border-[var(--rule)]"
            >
              <div className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)] tabular-nums">
                {stat.figure}
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-subtle)] mt-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

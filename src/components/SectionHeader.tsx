"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle: string;
}

/** Shared animated section heading with warm solar index pill. */
export default function SectionHeader({ index, label, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-center mb-14"
    >
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--border-strong)] bg-amber-500/10 text-xs font-mono tracking-widest uppercase text-[var(--accent-gold)] mb-4">
        <span className="text-[var(--accent-emerald)]">{index}</span>
        <span className="opacity-40">/</span>
        <span>{label}</span>
      </div>

      <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
        <span className="shimmer-text">{title}</span>
      </h2>

      <p className="mt-3 max-w-xl mx-auto text-sm md:text-base leading-relaxed text-[var(--text-secondary)]">
        {subtitle}
      </p>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent opacity-70"
      />
    </motion.div>
  );
}

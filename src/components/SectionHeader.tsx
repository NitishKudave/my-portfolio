"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle: string;
}

/** Left-aligned editorial section heading with understated typography. */
export default function SectionHeader({ label, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mb-12 max-w-2xl"
    >
      <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] font-semibold mb-2.5">
        {label}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
}

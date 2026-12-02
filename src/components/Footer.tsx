"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 w-full py-12 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-lg font-bold font-display text-[var(--text-primary)]">
              Nitish<span className="text-[var(--accent-gold)]">.</span>
            </span>
            <p className="text-[var(--text-muted)] text-xs font-mono">
              Full Stack Developer • Python, Django, Next.js &amp; Flutter
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs font-mono text-[var(--text-secondary)]">
            <a href="#about" className="hover:text-[var(--accent-gold)] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[var(--accent-gold)] transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-[var(--accent-gold)] transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-[var(--accent-gold)] transition-colors">
              Projects
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/NitishKudave"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href="https://linkedin.com/in/nitish-kudave-674a7b113"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-gold)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp size={13} className="text-[var(--accent-gold)]" />
            </motion.button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)] font-mono">
          <p>© {new Date().getFullYear()} Nitish Mohan Kudave. Crafted with Next.js &amp; Three.js.</p>
          <p>Press Ctrl+K anywhere for quick navigation</p>
        </div>
      </div>
    </footer>
  );
}

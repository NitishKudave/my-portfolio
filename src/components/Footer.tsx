"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 w-full bg-[var(--bg)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[var(--rule)]">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[var(--ink)]">
              {PROFILE.name}
            </p>
            <p className="font-mono text-xs text-[var(--ink-subtle)] mt-1">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="font-mono text-xs space-y-2">
            <p className="text-[10px] uppercase tracking-widest text-[var(--ink-subtle)] mb-2">
              Sections
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[var(--ink-muted)]">
              <a href="#about" className="hover:text-[var(--accent)] transition-colors">
                Practice
              </a>
              <a href="#projects" className="hover:text-[var(--accent)] transition-colors">
                Work
              </a>
              <a href="#experience" className="hover:text-[var(--accent)] transition-colors">
                History
              </a>
              <a href="#skills" className="hover:text-[var(--accent)] transition-colors">
                Stack
              </a>
            </div>
          </div>

          <div className="font-mono text-xs space-y-2">
            <p className="text-[10px] uppercase tracking-widest text-[var(--ink-subtle)] mb-2">
              Colophon
            </p>
            <p className="text-[var(--ink-muted)] leading-relaxed">
              Typeset in Bricolage Grotesque, Instrument Serif &amp; JetBrains Mono. Built cleanly
              on Next.js 16.
            </p>
          </div>

          <div className="flex sm:justify-end items-start gap-2.5 font-mono text-xs">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 border border-[var(--rule)] hover:border-[var(--accent)] text-[var(--ink-muted)] hover:text-[var(--accent)] inline-flex items-center gap-1 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="px-3 py-2 border border-[var(--rule)] hover:border-[var(--ink)] text-[var(--ink)] inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-subtle)]">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p>Press Ctrl+K for quick index</p>
        </div>
      </div>
    </footer>
  );
}

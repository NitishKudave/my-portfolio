"use client";

import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 w-full border-t border-[var(--border)] bg-[var(--bg-elevated)]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display font-bold text-base text-[var(--text)]">{PROFILE.name}</p>
          <p className="text-xs text-[var(--text-subtle)] mt-1">
            © {new Date().getFullYear()} {PROFILE.shortName} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--text-muted)]">
          <a href="#about" className="hover:text-[var(--accent)] transition-colors">About</a>
          <a href="#projects" className="hover:text-[var(--accent)] transition-colors">Projects</a>
          <a href="#experience" className="hover:text-[var(--accent)] transition-colors">Experience</a>
          <a href="#skills" className="hover:text-[var(--accent)] transition-colors">Skills</a>
          <a href="#contact" className="hover:text-[var(--accent)] transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={15} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={15} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-border)] text-xs font-mono text-[var(--text)] cursor-pointer transition-colors"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}

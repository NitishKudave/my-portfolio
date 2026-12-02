"use client";

import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 w-full py-10 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-base font-bold font-display text-[var(--text-primary)]">
              Nitish Mohan Kudave
            </span>
            <p className="text-[var(--text-muted)] text-xs font-mono">
              Full Stack Developer • Pune, India
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs font-mono text-[var(--text-secondary)]">
            <a href="#about" className="hover:text-[var(--accent)] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[var(--accent)] transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-[var(--accent)] transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-[var(--accent)] transition-colors">
              Projects
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/NitishKudave"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href="https://linkedin.com/in/nitish-kudave-674a7b113"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={15} />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)] font-mono">
          <p>© {new Date().getFullYear()} Nitish Mohan Kudave.</p>
          <p>
            MacBook Pro 3D model by{" "}
            <a
              href="https://sketchfab.com/3d-models/macbook-pro-m3-16-inch-2024-8e34fc2b303144f78490007d91ff57c4"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[var(--text-primary)]"
            >
              jackbaeten
            </a>{" "}
            (CC-BY 4.0) • Press Ctrl+K
          </p>
        </div>
      </div>
    </footer>
  );
}

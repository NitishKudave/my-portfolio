"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Command, ArrowDownToLine, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
      const ids = navItems.map((item) => item.href.slice(1));
      let current = "";
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 220) {
          current = ids[i];
          break;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 pointer-events-none">
        <nav
          className={`pointer-events-auto mx-auto transition-all duration-300 flex items-center justify-between gap-4 rounded-2xl ${
            scrolled
              ? "max-w-5xl bg-[var(--nav-bg)] backdrop-blur-xl border border-[var(--border-strong)] px-4 py-2.5 shadow-lg"
              : "max-w-7xl bg-transparent border border-transparent px-2 py-2.5"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-8 h-8 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] font-mono text-xs font-bold flex items-center justify-center transition-transform group-hover:scale-105">
              {PROFILE.monogram}
            </span>
            <span className="text-sm sm:text-base font-display font-bold tracking-tight text-[var(--text)]">
              {PROFILE.shortName}
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = activeSection === item.href.slice(1);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "text-[var(--text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-lg bg-[var(--surface-hover)] border border-[var(--border-strong)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-border)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
              title="Quick Navigation (Ctrl+K)"
            >
              <Command size={12} />
              <span>Ctrl K</span>
            </button>

            <a
              href={PROFILE.cvPath}
              download
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-semibold transition-colors"
            >
              <ArrowDownToLine size={13} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] cursor-pointer"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[var(--bg)]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 md:hidden px-6"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-3xl font-display font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <div className="flex flex-col w-full max-w-xs gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCommandPalette();
                }}
                className="btn-secondary w-full"
              >
                <Command size={14} /> Quick Search
              </button>
              <a
                href={PROFILE.cvPath}
                download
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                <ArrowDownToLine size={14} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

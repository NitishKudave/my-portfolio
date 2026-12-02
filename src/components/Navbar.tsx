"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Command, ArrowDownToLine, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => item.href.slice(1));
      let current = "";
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 220) {
          current = sections[i];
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
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none"
      >
        <nav
          className={`pointer-events-auto mx-auto transition-all duration-500 flex items-center justify-between ${
            scrolled
              ? "max-w-5xl glass rounded-full px-5 py-2.5"
              : "max-w-7xl bg-transparent px-2 py-2"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400/25 to-rose-500/20 border border-amber-400/40 flex items-center justify-center font-mono text-xs font-bold text-[var(--accent-gold)] group-hover:scale-105 transition-transform">
              NK
            </span>
            <span className="text-lg font-bold tracking-tight text-[var(--text-primary)] font-display">
              Nitish<span className="text-[var(--accent-gold)]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 text-sm font-medium bg-[var(--surface-muted)] border border-[var(--border-subtle)] rounded-full p-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--text-primary)] font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-amber-500/15 rounded-full border border-amber-400/35"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "Light Paper" : "Dark Studio"} theme`}
            >
              {theme === "dark" ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-amber-600" />}
            </button>

            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
              title="Open Quick Command Menu (Ctrl+K)"
            >
              <Command size={12} className="text-[var(--accent-gold)]" />
              <kbd className="text-[11px]">Ctrl K</kbd>
            </button>

            <a
              href="/cv.pdf"
              download
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#14110b] bg-gradient-to-r from-amber-400 to-rose-400 hover:shadow-[0_0_24px_rgba(245,158,11,0.4)] transition-all hover:-translate-y-0.5"
            >
              <ArrowDownToLine size={13} />
              Resume
            </a>

            <button
              type="button"
              className="md:hidden text-[var(--text-primary)] p-2 rounded-full bg-[var(--surface-muted)] border border-[var(--border-subtle)] cursor-pointer"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 glass flex flex-col items-center justify-center gap-7 md:hidden"
          >
            {navItems.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-display font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openCommandPalette();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-mono text-[var(--accent-gold)] border border-[var(--border-strong)] bg-amber-500/10"
            >
              <Command size={14} /> Quick Command Menu
            </button>

            <a
              href="/cv.pdf"
              download
              className="glow-button-filled inline-flex items-center gap-2"
              onClick={() => setMobileOpen(false)}
            >
              <ArrowDownToLine size={16} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

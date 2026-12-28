"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useSyncExternalStore } from "react";
import { Menu, X, Command, ArrowDownToLine, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

const emptySubscribe = () => () => {};

const navItems = [
  { code: "01", label: "Practice", href: "#about" },
  { code: "02", label: "Work", href: "#projects" },
  { code: "03", label: "History", href: "#experience" },
  { code: "04", label: "Stack", href: "#skills" },
  { code: "05", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istClock, setIstClock] = useState("");
  const { theme, toggleTheme } = useTheme();

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const updateClock = () => {
      setIstClock(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = navItems.map((item) => item.href.slice(1));
      let current = "";
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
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
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? "border-[var(--rule)] bg-[var(--nav-bg)] backdrop-blur-md"
            : "border-[var(--rule)] bg-[var(--bg)]/80 backdrop-blur-sm"
        }`}
      >
        <nav className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Monogram + Pune Telemetry */}
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/" className="inline-flex items-center gap-2 group shrink-0">
              <span className="font-mono text-xs font-semibold px-2 py-1 border border-[var(--rule-strong)] text-[var(--ink)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors">
                {PROFILE.monogram}®
              </span>
              <span className="hidden sm:inline font-display font-bold text-sm tracking-tight text-[var(--ink)]">
                {PROFILE.shortName}
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-[var(--rule)] font-mono text-[11px] text-[var(--ink-subtle)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--live)] animate-pulse" />
              <span>
                PUNE, IN{isClient && istClock ? ` · ${istClock} IST` : ""}
              </span>
            </div>
          </div>

          {/* Center: Dual-line Roll Index Links */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <Link
                  key={item.code}
                  href={item.href}
                  className="inline-flex items-baseline gap-1.5 py-1 text-xs font-mono uppercase tracking-wider group"
                >
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-[var(--accent)] font-semibold" : "text-[var(--ink-subtle)]"
                    }`}
                  >
                    {item.code}
                  </span>
                  <span className="roll-link h-[1.25em]">
                    <span className="roll-link-inner flex flex-col">
                      <span
                        className={
                          isActive
                            ? "text-[var(--accent)] font-semibold"
                            : "text-[var(--ink)]"
                        }
                      >
                        {item.label}
                      </span>
                      <span className="font-editorial text-[1.08em] text-[var(--accent)] normal-case tracking-normal">
                        {item.label}
                      </span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right: Theme + Palette + CV */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 h-8 px-2.5 border border-[var(--rule)] hover:border-[var(--rule-strong)] text-xs font-mono text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              title={`Switch to ${theme === "light" ? "Nocturne Dark" : "Atelier Light"}`}
            >
              {theme === "light" ? <Moon size={13} /> : <Sun size={13} />}
              <span className="hidden sm:inline">
                {theme === "light" ? "Nocturne" : "Atelier"}
              </span>
            </button>

            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden sm:inline-flex items-center gap-1 h-8 px-2.5 border border-[var(--rule)] hover:border-[var(--rule-strong)] text-[11px] font-mono text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              title="Quick Navigation (Ctrl+K)"
            >
              <Command size={11} />
              <span>K</span>
            </button>

            <a
              href={PROFILE.cvPath}
              download
              className="hidden md:inline-flex items-center gap-1.5 h-8 px-3 bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white text-[11px] font-mono uppercase tracking-wider font-medium transition-colors"
            >
              <ArrowDownToLine size={12} />
              <span>CV</span>
            </a>

            <button
              type="button"
              className="md:hidden h-8 w-8 flex items-center justify-center border border-[var(--rule)] text-[var(--ink)] cursor-pointer"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-[var(--bg)] pt-24 px-6 pb-8 flex flex-col justify-between md:hidden"
          >
            <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {navItems.map((item) => (
                <Link
                  key={item.code}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-5 flex items-baseline justify-between group"
                >
                  <span className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[var(--ink-subtle)]">
                    /{item.code}
                  </span>
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCommandPalette();
                }}
                className="atelier-btn-outline w-full"
              >
                <Command size={13} /> Open Index (Ctrl+K)
              </button>
              <a
                href={PROFILE.cvPath}
                download
                onClick={() => setMobileOpen(false)}
                className="atelier-btn-solid w-full"
              >
                <ArrowDownToLine size={13} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

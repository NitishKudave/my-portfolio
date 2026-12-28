"use client";

import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  Mail,
  ArrowDownToLine,
  Copy,
  Check,
  ExternalLink,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

interface PaletteItem {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Social";
  keywords: string;
  icon: React.ReactNode;
  action: () => void;
}

/** Crisp keyboard quick-navigation index triggered via Ctrl+K / Cmd+K. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const items: PaletteItem[] = useMemo(() => {
    const jump = (id: string) => {
      setOpen(false);
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "about",
        label: "01 · Practice & Ethos",
        group: "Navigate",
        keywords: "about bio stats overview ethos",
        icon: <User size={15} className="text-[var(--accent)]" />,
        action: () => jump("about"),
      },
      {
        id: "projects",
        label: "02 · Selected Work & Schematics",
        group: "Navigate",
        keywords: "orbinex oneasha rajnify ring concierge icmr amr iat projects",
        icon: <FolderGit2 size={15} className="text-[var(--accent)]" />,
        action: () => jump("projects"),
      },
      {
        id: "experience",
        label: "03 · Work History",
        group: "Navigate",
        keywords: "experience career raygain globe minds sagveek",
        icon: <Briefcase size={15} className="text-[var(--accent)]" />,
        action: () => jump("experience"),
      },
      {
        id: "skills",
        label: "04 · Capabilities Matrix",
        group: "Navigate",
        keywords: "skills python django react nextjs flutter aws docker",
        icon: <Cpu size={15} className="text-[var(--accent)]" />,
        action: () => jump("skills"),
      },
      {
        id: "contact",
        label: "05 · Direct Dispatch",
        group: "Navigate",
        keywords: "contact hire message email phone pune",
        icon: <Mail size={15} className="text-[var(--accent)]" />,
        action: () => jump("contact"),
      },
      {
        id: "theme",
        label: theme === "light" ? "Switch to Nocturne (Dark)" : "Switch to Atelier (Light)",
        group: "Actions",
        keywords: "theme light dark mode atelier nocturne",
        icon: theme === "light" ? <Moon size={15} /> : <Sun size={15} />,
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "copy-email",
        label: copiedEmail ? `Copied ${PROFILE.email}` : "Copy Email Address",
        group: "Actions",
        keywords: "email gmail copy mail",
        icon: copiedEmail ? <Check size={15} className="text-[var(--live)]" /> : <Copy size={15} />,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: "download-cv",
        label: "Download Resume (PDF)",
        group: "Actions",
        keywords: "cv resume pdf download",
        icon: <ArrowDownToLine size={15} />,
        action: () => {
          setOpen(false);
          const a = document.createElement("a");
          a.href = PROFILE.cvPath;
          a.download = "Nitish_Mohan_Kudave_CV.pdf";
          a.click();
        },
      },
      {
        id: "github",
        label: "Open GitHub (@NitishKudave)",
        group: "Social",
        keywords: "git code repositories",
        icon: <ExternalLink size={15} />,
        action: () => {
          setOpen(false);
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn Profile",
        group: "Social",
        keywords: "linkedin network profile",
        icon: <ExternalLink size={15} />,
        action: () => {
          setOpen(false);
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];
  }, [copiedEmail, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) => item.label.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeSelected = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[safeSelected]?.action();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-xs flex items-start justify-center pt-[14vh] px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-[var(--rule-strong)] shadow-2xl overflow-hidden"
            style={{ background: "var(--modal-bg)" }}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--rule)]">
              <Search size={16} className="text-[var(--ink-subtle)] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to section, switch theme, or copy email..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder-[var(--ink-subtle)] outline-none font-mono"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
                aria-label="Close command index"
              >
                <X size={15} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[var(--rule)]">
              {filtered.length === 0 ? (
                <p className="text-center text-xs font-mono text-[var(--ink-subtle)] py-8">
                  NO MATCHING INDEX ENTRIES
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === safeSelected;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--ink)] font-medium"
                          : "text-[var(--ink-muted)] hover:bg-[var(--surface-hover)]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--ink-subtle)]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--rule)] flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[var(--ink-subtle)] bg-[var(--bg)]">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

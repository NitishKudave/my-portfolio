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

interface PaletteItem {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Social";
  keywords: string;
  icon: React.ReactNode;
  action: () => void;
}

/** Raycast-style Ctrl+K / Cmd+K quick command palette. */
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
        label: "About & Workstation",
        group: "Navigate",
        keywords: "bio stats overview workstation",
        icon: <User size={16} className="text-[var(--accent)]" />,
        action: () => jump("about"),
      },
      {
        id: "skills",
        label: "Engineering Stack",
        group: "Navigate",
        keywords: "python django react nextjs flutter aws docker",
        icon: <Cpu size={16} className="text-[var(--accent)]" />,
        action: () => jump("skills"),
      },
      {
        id: "experience",
        label: "Work Experience",
        group: "Navigate",
        keywords: "work career raygain globe minds sagveek",
        icon: <Briefcase size={16} className="text-[var(--accent)]" />,
        action: () => jump("experience"),
      },
      {
        id: "projects",
        label: "Selected Work & GitHub Projects",
        group: "Navigate",
        keywords: "orbinex oneasha rajnify ring concierge icmr amr iat",
        icon: <FolderGit2 size={16} className="text-[var(--accent)]" />,
        action: () => jump("projects"),
      },
      {
        id: "contact",
        label: "Contact & 3D Globe",
        group: "Navigate",
        keywords: "hire message email phone pune globe",
        icon: <Mail size={16} className="text-[var(--accent)]" />,
        action: () => jump("contact"),
      },
      {
        id: "theme",
        label: theme === "light" ? "Switch to Dark Theme" : "Switch to Light Theme",
        group: "Actions",
        keywords: "theme light dark mode sun moon",
        icon: theme === "light" ? <Moon size={16} /> : <Sun size={16} />,
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "copy-email",
        label: copiedEmail ? "Copied nitishkudave111@gmail.com!" : "Copy Email Address",
        group: "Actions",
        keywords: "email gmail copy mail",
        icon: copiedEmail ? <Check size={16} className="text-[var(--status-green)]" /> : <Copy size={16} />,
        action: () => {
          navigator.clipboard?.writeText("nitishkudave111@gmail.com");
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: "download-cv",
        label: "Download Resume (PDF)",
        group: "Actions",
        keywords: "cv resume pdf download",
        icon: <ArrowDownToLine size={16} />,
        action: () => {
          setOpen(false);
          const a = document.createElement("a");
          a.href = "/cv.pdf";
          a.download = "Nitish_Mohan_Kudave_CV.pdf";
          a.click();
        },
      },
      {
        id: "github",
        label: "Open GitHub (@NitishKudave)",
        group: "Social",
        keywords: "git code repositories",
        icon: <ExternalLink size={16} />,
        action: () => {
          setOpen(false);
          window.open("https://github.com/NitishKudave", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn Profile",
        group: "Social",
        keywords: "linkedin network profile",
        icon: <ExternalLink size={16} />,
        action: () => {
          setOpen(false);
          window.open("https://linkedin.com/in/nitish-kudave-674a7b113", "_blank", "noopener,noreferrer");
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
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] shadow-2xl overflow-hidden"
            style={{ background: "var(--modal-bg)" }}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search size={17} className="text-[var(--text-muted)] shrink-0" />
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
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-md cursor-pointer"
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-center text-sm text-[var(--text-muted)] py-8">
                  No matching commands found.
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
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--text-primary)] font-medium"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">{item.group}</span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] bg-[var(--surface-muted)]">
              <span>↑↓ Navigate • ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

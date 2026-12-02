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
        label: "Jump to About & 3D Studio",
        group: "Navigate",
        keywords: "bio stats overview workstation 3d",
        icon: <User size={16} className="text-[var(--accent-gold)]" />,
        action: () => jump("about"),
      },
      {
        id: "skills",
        label: "Jump to Technical Skills",
        group: "Navigate",
        keywords: "python django react nextjs flutter aws docker",
        icon: <Cpu size={16} className="text-[var(--accent-coral)]" />,
        action: () => jump("skills"),
      },
      {
        id: "experience",
        label: "Jump to Career Timeline",
        group: "Navigate",
        keywords: "work career raygain globe minds sagveek",
        icon: <Briefcase size={16} className="text-[var(--accent-emerald)]" />,
        action: () => jump("experience"),
      },
      {
        id: "projects",
        label: "Jump to Live Projects & GitHub",
        group: "Navigate",
        keywords: "orbinex oneasha rajnify ring concierge icmr amr iat",
        icon: <FolderGit2 size={16} className="text-[var(--accent-gold)]" />,
        action: () => jump("projects"),
      },
      {
        id: "contact",
        label: "Jump to 3D Globe & Contact",
        group: "Navigate",
        keywords: "hire message email phone pune globe",
        icon: <Mail size={16} className="text-[var(--accent-coral)]" />,
        action: () => jump("contact"),
      },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to Light Paper Theme" : "Switch to Dark Studio Theme",
        group: "Actions",
        keywords: "theme light dark mode color sun moon",
        icon:
          theme === "dark" ? (
            <Sun size={16} className="text-amber-400" />
          ) : (
            <Moon size={16} className="text-amber-600" />
          ),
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
        icon: copiedEmail ? (
          <Check size={16} className="text-emerald-400" />
        ) : (
          <Copy size={16} className="text-[var(--accent-gold)]" />
        ),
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
        icon: <ArrowDownToLine size={16} className="text-emerald-400" />,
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
        icon: <ExternalLink size={16} className="text-[var(--text-secondary)]" />,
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
        icon: <ExternalLink size={16} className="text-[var(--accent-gold)]" />,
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
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-md flex items-start justify-center pt-[14vh] px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden"
            style={{ background: "var(--modal-bg)" }}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search size={18} className="text-[var(--accent-gold)] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search sections, theme, or actions..."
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
                          ? "bg-amber-500/15 text-[var(--text-primary)] border border-amber-400/35"
                          : "text-[var(--text-secondary)] border border-transparent hover:bg-[var(--surface-muted)]"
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

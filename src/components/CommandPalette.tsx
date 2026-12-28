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
  group: "Navigate" | "Actions" | "Links";
  keywords: string;
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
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
    const onOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const items: PaletteItem[] = useMemo(() => {
    const jump = (id: string) => {
      setOpen(false);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "about",
        label: "About",
        group: "Navigate",
        keywords: "about bio details",
        icon: <User size={15} className="text-[var(--accent)]" />,
        action: () => jump("about"),
      },
      {
        id: "projects",
        label: "Projects",
        group: "Navigate",
        keywords: "orbinex oneasha ring concierge rajnify icmr amr iat work",
        icon: <FolderGit2 size={15} className="text-[var(--accent)]" />,
        action: () => jump("projects"),
      },
      {
        id: "experience",
        label: "Experience",
        group: "Navigate",
        keywords: "raygain globe minds sagveek history",
        icon: <Briefcase size={15} className="text-[var(--accent)]" />,
        action: () => jump("experience"),
      },
      {
        id: "skills",
        label: "Skills",
        group: "Navigate",
        keywords: "python django react nextjs flutter aws docker",
        icon: <Cpu size={15} className="text-[var(--accent)]" />,
        action: () => jump("skills"),
      },
      {
        id: "contact",
        label: "Contact",
        group: "Navigate",
        keywords: "email phone message hire",
        icon: <Mail size={15} className="text-[var(--accent)]" />,
        action: () => jump("contact"),
      },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        group: "Actions",
        keywords: "theme light dark",
        icon: theme === "dark" ? <Sun size={15} /> : <Moon size={15} />,
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "copy-email",
        label: copied ? `Copied ${PROFILE.email}` : "Copy Email Address",
        group: "Actions",
        keywords: "email copy gmail",
        icon: copied ? <Check size={15} className="text-[var(--accent)]" /> : <Copy size={15} />,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "cv",
        label: "Download Resume (PDF)",
        group: "Actions",
        keywords: "cv resume pdf",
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
        label: "GitHub (@NitishKudave)",
        group: "Links",
        keywords: "github code repos",
        icon: <ExternalLink size={15} />,
        action: () => {
          setOpen(false);
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "linkedin",
        label: "LinkedIn Profile",
        group: "Links",
        keywords: "linkedin profile",
        icon: <ExternalLink size={15} />,
        action: () => {
          setOpen(false);
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];
  }, [copied, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIdx = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((p) => (p + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((p) => (p - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[safeIdx]?.action();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] shadow-2xl overflow-hidden"
            style={{ background: "var(--modal-bg)" }}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
              <Search size={16} className="text-[var(--text-subtle)] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Jump to a section or action..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder-[var(--text-subtle)] outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 text-[var(--text-subtle)] hover:text-[var(--text)] cursor-pointer"
                aria-label="Close quick search"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-center text-sm text-[var(--text-subtle)] py-8">
                  No matching results.
                </p>
              ) : (
                filtered.map((item, i) => {
                  const active = i === safeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(i)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm cursor-pointer transition-colors ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--text)] font-medium"
                          : "text-[var(--text-muted)] hover:bg-[var(--surface-hover)]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-subtle)]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowDownToLine, Copy, Check } from "lucide-react";
import BlueprintCanvas from "@/components/BlueprintCanvas";
import { PROFILE } from "@/data/portfolio";

const dossierColumns = [
  {
    code: "01 / CURRENT ROLE",
    primary: "Web Developer · Raygain Technologies",
    secondary: "June 2023 — Present",
  },
  {
    code: "02 / APPLICATION LAYER",
    primary: "Python · Django DRF · Next.js · Flutter",
    secondary: "TypeScript & React SSR",
  },
  {
    code: "03 / SYSTEMS & CLOUD",
    primary: "PostgreSQL · AWS Bedrock · Docker",
    secondary: "RBAC, OAuth 2.0 & CI/CD",
  },
  {
    code: "04 / DISPATCH STATUS",
    primary: "Open to Senior Full-Stack Roles",
    secondary: "Pune, India · Remote Ready",
  },
];

export default function Hero() {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCoords = useCallback((next: { x: number; y: number } | null) => {
    setCoords(next);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative w-full pt-16 overflow-hidden border-b border-[var(--rule)]">
      {/* Subtle interactive crosshair drafting field */}
      <BlueprintCanvas onPointerMoveCoord={handleCoords} />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 md:pt-16 pb-10 sm:pb-14">
        {/* Top Metadata Telemetry Rail */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pb-6 border-b border-[var(--rule)] font-mono text-[11px] uppercase tracking-widest text-[var(--ink-subtle)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[var(--accent)] font-semibold whitespace-nowrap">FOLIO // 2026</span>
            <span>·</span>
            <span>FULL-STACK &amp; SYSTEMS ENGINEERING</span>
          </div>

          <div className="hidden md:flex items-center gap-4 tabular-nums">
            <span>LAT 18.52°N · LON 73.85°E</span>
            <span className="w-32 text-right text-[var(--ink-muted)]">
              {coords ? `X:${String(coords.x).padStart(4, "0")} Y:${String(coords.y).padStart(4, "0")}` : "DRAFTING GRID"}
            </span>
          </div>
        </div>

        {/* Monumental Typographic Statement (No Avatars / No AI Toy Gadgets) */}
        <div className="pt-8 sm:pt-12 pb-10 sm:pb-12">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 24, opacity: 0.92 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.45rem,7vw,5.85rem)] text-[var(--ink)]"
            >
              Nitish Mohan Kudave
            </motion.h1>
          </div>

          <div className="overflow-hidden mt-2 sm:mt-3">
            <motion.p
              initial={{ y: 20, opacity: 0.92 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold tracking-[-0.03em] leading-[1.04] text-[clamp(1.75rem,4.9vw,4.1rem)] text-[var(--ink-muted)]"
            >
              Architecting web platforms{" "}
              <span className="font-editorial font-normal text-[var(--accent)] text-[1.12em]">
                built to endure.
              </span>
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-7 sm:mt-9 grid lg:grid-cols-12 gap-7 items-end"
          >
            <p className="lg:col-span-7 text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-2xl">
              Three years shipping secure, production-grade backends and responsive client
              applications across{" "}
              <span className="text-[var(--ink)] font-medium">Python, Django REST, Next.js</span>, and{" "}
              <span className="text-[var(--ink)] font-medium">Flutter</span>—engineered cleanly for scale on{" "}
              <span className="text-[var(--ink)] font-medium">AWS</span> and Vercel.
            </p>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
              <a href="#projects" className="atelier-btn-solid">
                <span>Selected Work</span>
                <ArrowDownRight size={15} />
              </a>

              <a href={PROFILE.cvPath} download className="atelier-btn-outline">
                <ArrowDownToLine size={14} />
                <span>Resume</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="atelier-btn-outline cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} className="text-[var(--live)]" /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Email"}</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Dossier Specification Ledger */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--rule)] bg-[var(--surface)]/80">
          {dossierColumns.map((col) => (
            <div
              key={col.code}
              className="p-5 border-r border-b border-[var(--rule)] hover:bg-[var(--surface-hover)] transition-colors"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)] mb-2">
                {col.code}
              </p>
              <p className="text-sm font-semibold text-[var(--ink)] leading-snug">{col.primary}</p>
              <p className="font-mono text-[11px] text-[var(--ink-subtle)] mt-1">{col.secondary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Check, MapPin, Briefcase, Mail, Phone, Clock } from "lucide-react";
import { ABOUT_TABS, PROFILE } from "@/data/portfolio";
import TiltCard from "@/components/TiltCard";

const emptySubscribe = () => () => {};

export default function About() {
  const [activeTab, setActiveTab] = useState<(typeof ABOUT_TABS)[number]["id"]>("overview");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [istTime, setIstTime] = useState("");

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const tick = () => {
      setIstTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const current = ABOUT_TABS.find((t) => t.id === activeTab) ?? ABOUT_TABS[0];

  const copyText = (key: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <section id="about" className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
          About
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
          Reliable engineering, clean execution
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)]">
          Focused on backend stability, clean APIs, and responsive user experiences.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Story + Tabs */}
        <motion.div
          initial={{ opacity: 0.92, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7"
        >
          <TiltCard className="p-6 sm:p-8 h-full" maxTilt={3.5}>
            <div className="flex flex-col justify-between h-full gap-6">
              <div>
                <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] mb-6">
                  {ABOUT_TABS.map((tab) => {
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "text-[var(--on-accent)]"
                            : "text-[var(--text-muted)] hover:text-[var(--text)]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="aboutTabBg"
                            className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text)] leading-snug">
                      {current.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                      {current.paragraphs[0]}
                    </p>
                    <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                      {current.paragraphs[1]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="pt-5 border-t border-[var(--border)] flex flex-wrap gap-2 text-xs font-mono text-[var(--text-muted)]">
                {["Python", "Django DRF", "React & Next.js", "TypeScript", "Flutter", "PostgreSQL", "AWS"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)]"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Right: Clean Snapshot Details Card */}
        <motion.div
          initial={{ opacity: 0.92, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="lg:col-span-5"
        >
          <TiltCard className="p-6 sm:p-7 h-full" maxTilt={5}>
            <div className="flex flex-col justify-between h-full gap-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--text)] mb-1">
                  Quick Details
                </h3>
                <p className="text-xs text-[var(--text-subtle)] mb-5">
                  Snapshot of current role and contact info.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <Briefcase size={15} className="text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[var(--text-subtle)]">Current Role</p>
                      <p className="text-sm font-medium text-[var(--text)] truncate">
                        Web Developer · Raygain Technologies
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <MapPin size={15} className="text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[var(--text-subtle)]">Location</p>
                      <p className="text-sm font-medium text-[var(--text)]">
                        Pune, India (Remote &amp; On-site)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <Clock size={15} className="text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[var(--text-subtle)]">Local Time</p>
                      <p className="text-sm font-medium font-mono text-[var(--text)]">
                        {isClient && istTime ? `${istTime} IST` : "IST (UTC+5:30)"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail size={15} className="text-[var(--accent)] shrink-0" />
                      <span className="text-sm text-[var(--text)] truncate">{PROFILE.email}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText("email", PROFILE.email)}
                      className="p-1.5 rounded-md border border-[var(--border)] hover:border-[var(--accent-border)] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer shrink-0"
                      aria-label="Copy email"
                    >
                      {copiedField === "email" ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div className="flex items-center gap-3 min-w-0">
                      <Phone size={15} className="text-[var(--accent)] shrink-0" />
                      <span className="text-sm font-mono text-[var(--text)]">{PROFILE.phone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText("phone", PROFILE.phone)}
                      className="p-1.5 rounded-md border border-[var(--border)] hover:border-[var(--accent-border)] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer shrink-0"
                      aria-label="Copy phone"
                    >
                      {copiedField === "phone" ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Copy, Check, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyValue = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const endpoint = "https://formspree.io/f/xgoblydz";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full border-b border-[var(--rule)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="flex items-center justify-between pb-6 mb-12 border-b border-[var(--rule)] font-mono text-xs uppercase tracking-widest text-[var(--ink-subtle)]">
          <span>
            <span className="text-[var(--accent)] font-semibold mr-2">05</span> Direct Dispatch
          </span>
          <span className="hidden sm:inline">Pune, India · Worldwide Remote</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Oversized Invitation + Direct Ledger */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)] leading-[1.05]">
                Let&apos;s build something{" "}
                <span className="font-editorial font-normal text-[var(--accent)]">resilient.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-md">
                Available for senior full-stack engineering roles, Django/Next.js system builds,
                and product collaborations.
              </p>
            </div>

            <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)]">
                    Electronic Mail
                  </p>
                  <p className="text-sm font-medium text-[var(--ink)] mt-0.5">{PROFILE.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("email", PROFILE.email)}
                  className="p-2 border border-[var(--rule)] hover:border-[var(--accent)] text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedKey === "email" ? (
                    <Check size={14} className="text-[var(--live)]" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)]">
                    Telephone
                  </p>
                  <p className="text-sm font-medium text-[var(--ink)] mt-0.5 font-mono">
                    {PROFILE.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("phone", PROFILE.phone)}
                  className="p-2 border border-[var(--rule)] hover:border-[var(--accent)] text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copiedKey === "phone" ? (
                    <Check size={14} className="text-[var(--live)]" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)]">
                  Networks
                </span>
                <div className="flex items-center gap-5 font-mono text-xs">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Underlined Dispatch Form */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="lg:col-span-7 border border-[var(--rule)] bg-[var(--surface)] p-6 sm:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid sm:grid-cols-2 gap-7">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)] mb-1"
                  >
                    01 / Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="monograph-input"
                    placeholder="Ada Lovelace"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)] mb-1"
                  >
                    02 / Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="monograph-input"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-[10px] uppercase tracking-widest text-[var(--ink-subtle)] mb-1"
                >
                  03 / Project Brief or Role Inquiry
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="monograph-input resize-none"
                  placeholder="Share context, timeline, or engineering scope..."
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent)] border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-3">
                  <AlertCircle size={14} />
                  <span>Delivery error. Please email {PROFILE.email} directly.</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                  Replies typically within 24 hours.
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="atelier-btn-solid disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle size={14} />
                      <span>Dispatched</span>
                    </>
                  ) : (
                    <>
                      <Send size={13} />
                      <span>Send Dispatch</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

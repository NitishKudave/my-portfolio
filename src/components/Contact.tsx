"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Copy, Check } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import TiltCard from "@/components/TiltCard";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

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

    try {
      const response = await fetch("https://formspree.io/f/xgoblydz", {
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
    <section id="contact" className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
          Contact
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
          Get in Touch
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)]">
          Open to full-stack engineering roles, freelance builds, and project collaborations.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <motion.div
          initial={{ opacity: 0.92, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5"
        >
          <TiltCard className="p-6 sm:p-8 h-full" maxTilt={4}>
            <div className="flex flex-col justify-between h-full gap-6">
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                  Direct Contact
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Reach out directly by email or phone, or send a message using the form. I usually
                  reply within a day.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail size={16} className="text-[var(--accent)] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] text-[var(--text-subtle)]">Email</p>
                        <p className="text-sm text-[var(--text)] truncate">{PROFILE.email}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue("email", PROFILE.email)}
                      className="p-2 rounded-lg border border-[var(--border)] hover:border-[var(--accent-border)] text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer shrink-0 transition-colors"
                      aria-label="Copy email"
                    >
                      {copiedKey === "email" ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div className="flex items-center gap-3 min-w-0">
                      <Phone size={16} className="text-[var(--accent)] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] text-[var(--text-subtle)]">Phone</p>
                        <p className="text-sm font-mono text-[var(--text)]">{PROFILE.phone}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue("phone", PROFILE.phone)}
                      className="p-2 rounded-lg border border-[var(--border)] hover:border-[var(--accent-border)] text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer shrink-0 transition-colors"
                      aria-label="Copy phone"
                    >
                      {copiedKey === "phone" ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <MapPin size={16} className="text-[var(--accent)] shrink-0" />
                    <div>
                      <p className="text-[11px] text-[var(--text-subtle)]">Location</p>
                      <p className="text-sm text-[var(--text)]">Pune, India (Remote &amp; On-site)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--border)] flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--text-subtle)]">Profiles</span>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] hover:border-[var(--accent-border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={15} />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                    aria-label="GitHub"
                  >
                    <GithubIcon size={15} />
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.92, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="lg:col-span-7"
        >
          <TiltCard className="p-6 sm:p-8 h-full" maxTilt={2.5}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 h-full">
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                  Send a Message
                </h3>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                  Share project details, role information, or timeline.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-medium text-[var(--text-muted)]">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="form-field"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-medium text-[var(--text-muted)]">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="form-field"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 flex-grow">
                <label htmlFor="message" className="text-xs font-medium text-[var(--text-muted)]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="form-field resize-none flex-grow"
                  placeholder="Tell me about your project or role..."
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/25 rounded-lg px-3.5 py-2.5">
                  <AlertCircle size={15} />
                  <span>Could not send message. Please email {PROFILE.email} directly.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary justify-center disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : status === "success" ? (
                  <>
                    <CheckCircle size={16} />
                    <span>Message Sent</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}

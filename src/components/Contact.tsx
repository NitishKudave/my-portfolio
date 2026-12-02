"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Copy, Check } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/SpotlightCard";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const ContactGlobe3D = dynamic(() => import("@/components/ContactGlobe3D"), { ssr: false });

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyValue = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1800);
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

  const contactInfo = [
    {
      key: "email",
      icon: <Mail size={18} />,
      label: "Email",
      text: "nitishkudave111@gmail.com",
      copyable: true,
      color: "#f59e0b",
    },
    {
      key: "phone",
      icon: <Phone size={18} />,
      label: "Phone",
      text: "+91 9970034911",
      copyable: true,
      color: "#fb7185",
    },
    {
      key: "location",
      icon: <MapPin size={18} />,
      label: "Location",
      text: "Pune, India (Remote & On-site)",
      copyable: false,
      color: "#10b981",
    },
  ];

  return (
    <section id="contact" className="py-28 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="05"
        label="Contact"
        title="Let's Connect Globally"
        subtitle="Spin the 3D globe or send a direct message — always happy to discuss new projects and full-stack roles."
      />

      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive 3D Globe + Direct Details */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
            <div>
              <ContactGlobe3D />

              <div className="space-y-3 mt-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--surface-muted)] border border-[var(--border-subtle)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          color: item.color,
                          background: `${item.color}18`,
                          border: `1px solid ${item.color}35`,
                        }}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          {item.label}
                        </div>
                        <div className="text-sm text-[var(--text-primary)] truncate">{item.text}</div>
                      </div>
                    </div>

                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() => copyValue(item.key, item.text)}
                        className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border-subtle)] transition-colors shrink-0 cursor-pointer"
                        aria-label={`Copy ${item.label}`}
                      >
                        {copiedField === item.key ? (
                          <Check size={14} className="text-[var(--accent-emerald)]" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--text-muted)]">Social Profiles</span>
              <div className="flex gap-2.5">
                <a
                  href="https://linkedin.com/in/nitish-kudave-674a7b113"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-gold)] hover:border-[var(--border-strong)] transition-all"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>
                <a
                  href="https://github.com/NitishKudave"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                  aria-label="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right: Message Form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <SpotlightCard className="p-7 sm:p-8 h-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 h-full">
              <div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">Send a Message</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  Tell me about your product idea, engineering team, or timeline.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-mono text-[var(--text-secondary)] uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="glow-input"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-mono text-[var(--text-secondary)] uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="glow-input"
                    placeholder="you@domain.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 flex-grow">
                <label htmlFor="message" className="text-xs font-mono text-[var(--text-secondary)] uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="glow-input resize-none flex-grow"
                  placeholder="Share project details, scope, or opportunities..."
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/25 rounded-xl px-4 py-2.5">
                  <AlertCircle size={15} />
                  <span>Could not send right now. Please email nitishkudave111@gmail.com directly.</span>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="glow-button-filled flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <motion.span
                      className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    />
                    Sending Message...
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle size={18} /> Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </motion.button>
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}

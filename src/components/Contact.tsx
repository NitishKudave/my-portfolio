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
      icon: <Mail size={16} />,
      label: "Email",
      text: "nitishkudave111@gmail.com",
      copyable: true,
    },
    {
      key: "phone",
      icon: <Phone size={16} />,
      label: "Phone",
      text: "+91 9970034911",
      copyable: true,
    },
    {
      key: "location",
      icon: <MapPin size={16} />,
      label: "Location",
      text: "Pune, India (Remote & On-site)",
      copyable: false,
    },
  ];

  return (
    <section id="contact" className="py-24 w-full max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader
        index="05"
        label="Contact"
        title="Get In Touch"
        subtitle="Open to full-stack engineering roles, freelance product builds, and technical collaborations."
      />

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: 3D Globe + Direct Details */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="p-6 h-full flex flex-col justify-between">
            <div>
              <ContactGlobe3D />

              <div className="space-y-3 mt-5">
                {contactInfo.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--surface-muted)] border border-[var(--border-subtle)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent)]">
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
                        className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] transition-colors shrink-0 cursor-pointer"
                        aria-label={`Copy ${item.label}`}
                      >
                        {copiedField === item.key ? (
                          <Check size={14} className="text-[var(--status-green)]" />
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
              <span className="text-xs font-mono text-[var(--text-muted)]">Social Links</span>
              <div className="flex gap-2">
                <a
                  href="https://linkedin.com/in/nitish-kudave-674a7b113"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-strong)] transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href="https://github.com/NitishKudave"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon size={16} />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <SpotlightCard className="p-6 sm:p-8 h-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 h-full">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">Send a Message</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  Share your project scope, role details, or timeline — I&apos;ll reply promptly.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-mono text-[var(--text-secondary)] uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="field-input"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-mono text-[var(--text-secondary)] uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="field-input"
                    placeholder="you@domain.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 flex-grow">
                <label htmlFor="message" className="text-xs font-mono text-[var(--text-secondary)] uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="field-input resize-none flex-grow"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-xs text-red-600 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5">
                  <AlertCircle size={15} />
                  <span>Could not send right now. Please email nitishkudave111@gmail.com directly.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-accent justify-center disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>Sending Message...</>
                ) : status === "success" ? (
                  <>
                    <CheckCircle size={16} /> Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={15} /> Send Message
                  </>
                )}
              </button>
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}

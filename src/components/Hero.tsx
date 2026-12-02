"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Box,
  UserCheck,
  Hand,
  Mail,
} from "lucide-react";
import avatarImg from "@/assets/avatar.jpg";
import TypingAnimation from "@/components/TypingAnimation";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const InteractiveScene = dynamic(() => import("@/components/Scene"), { ssr: false });

const emptySubscribe = () => () => {};

const greetingMessages = [
  "Hey there! Let's build something awesome together.",
  "3+ years shipping Python, Django, Next.js & Flutter products.",
  "Currently open to full-stack engineering roles & consulting.",
];

export default function Hero() {
  const [stageMode, setStageMode] = useState<"avatar" | "orbit3d">("avatar");
  const [waveIndex, setWaveIndex] = useState<number | null>(null);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [istTime, setIstTime] = useState("");

  // 3D tilt for the avatar card
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleAvatarPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cardX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetAvatarTilt = () => {
    cardX.set(0);
    cardY.set(0);
  };

  const triggerWave = () => {
    setWaveIndex((prev) => (prev === null ? 0 : (prev + 1) % greetingMessages.length));
  };

  return (
    <section className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-28 md:pt-36 pb-16">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 text-xs font-mono text-[var(--text-secondary)] mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--status-green)]" />
            <span>
              Available for opportunities • Pune, India
              {isClient && istTime ? ` (${istTime} IST)` : ""}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]"
          >
            Nitish Mohan Kudave
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.5 }}
            className="text-xl sm:text-2xl lg:text-3xl mt-3"
          >
            <TypingAnimation />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.5 }}
            className="mt-5 text-base sm:text-[1.05rem] text-[var(--text-secondary)] max-w-xl leading-relaxed"
          >
            I build secure, high-reliability web platforms and cross-platform mobile applications
            with Python, Django, React.js, Next.js, and Flutter — deployed cleanly on AWS and Vercel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-8"
          >
            <a href="#projects" className="btn-primary">
              View Selected Work <ArrowUpRight size={16} />
            </a>

            <a href="/cv.pdf" download className="btn-secondary">
              <ArrowDownToLine size={15} /> Download CV
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              <Mail size={15} /> Contact
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="mt-10 pt-6 border-t border-[var(--border-subtle)] w-full max-w-lg flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-mono text-[var(--text-muted)]"
          >
            <a
              href="https://github.com/NitishKudave"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[var(--text-primary)] transition-colors"
            >
              <GithubIcon size={14} />
              <span>github.com/NitishKudave</span>
            </a>
            <a
              href="https://linkedin.com/in/nitish-kudave-674a7b113"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
            >
              <LinkedinIcon size={14} />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Bright Pastel 3D Avatar + Interactive 3D Playground */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end"
        >
          <div className="w-full max-w-[380px]">
            {/* Mode Switcher */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {stageMode === "avatar" ? "3D Avatar" : "Interactive 3D Object"}
              </span>
              <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => setStageMode("avatar")}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    stageMode === "avatar"
                      ? "bg-[var(--text-primary)] text-[var(--bg)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <UserCheck size={12} /> 3D Avatar
                </button>
                <button
                  type="button"
                  onClick={() => setStageMode("orbit3d")}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    stageMode === "orbit3d"
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Box size={12} /> 3D View
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {stageMode === "avatar" ? (
                <motion.div
                  key="avatar-card"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  style={{ perspective: 1100 }}
                  onPointerMove={handleAvatarPointerMove}
                  onPointerLeave={resetAvatarTilt}
                >
                  <motion.div
                    style={{ rotateX, rotateY }}
                    className="studio-card rounded-2xl p-2.5"
                  >
                    <div
                      className="relative aspect-square rounded-xl overflow-hidden"
                      style={{ background: "var(--stage-bg)" }}
                    >
                      <Image
                        src={avatarImg}
                        alt="3D Stylized Avatar of Nitish Mohan Kudave"
                        placeholder="blur"
                        priority
                        className="w-full h-full object-cover"
                      />

                      <AnimatePresence>
                        {waveIndex !== null && (
                          <motion.div
                            key={waveIndex}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="absolute top-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-white/95 text-[#0f172a] text-xs shadow-lg border border-blue-200/70"
                          >
                            <span className="font-semibold text-[#2563eb]">Nitish: </span>
                            {greetingMessages[waveIndex]}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="px-2 pt-3 pb-1 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-[var(--text-primary)]">Nitish Kudave</p>
                        <p className="text-xs text-[var(--text-muted)] font-mono">
                          3+ yrs • Full Stack Engineer
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={triggerWave}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-soft)] hover:bg-[var(--accent)] hover:text-white text-[var(--accent)] border border-[var(--accent-border)] transition-colors cursor-pointer"
                      >
                        <Hand size={13} /> Say Hi
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="orbit-3d-card"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="studio-card rounded-2xl p-2.5"
                >
                  <div
                    className="relative h-[380px] rounded-xl overflow-hidden cursor-grab active:cursor-grabbing"
                    style={{ background: "var(--stage-bg)" }}
                  >
                    <InteractiveScene />
                    <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)]">
                      <span>Interactive 3D Sculpture</span>
                      <span>Drag to rotate</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  Mail,
  Sparkles,
  MapPin,
  Box,
  UserCheck,
  Hand,
  ArrowUpRight,
} from "lucide-react";
import avatarImg from "@/assets/avatar.jpg";
import TypingAnimation from "@/components/TypingAnimation";
import { GithubIcon } from "@/components/SocialIcons";

const InteractiveScene = dynamic(() => import("@/components/Scene"), { ssr: false });

const emptySubscribe = () => () => {};

const greetingMessages = [
  "Hey! Let's ship something awesome together.",
  "3+ yrs crafting Python, Django, Next.js & Flutter!",
  "Open to full-stack roles & high-impact builds.",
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

  // 3D Tilt Values for Avatar Card
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [11, -11]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-12, 12]), {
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
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    cardX.set(nx);
    cardY.set(ny);
  };

  const resetAvatarTilt = () => {
    cardX.set(0);
    cardY.set(0);
  };

  const triggerWave = () => {
    setWaveIndex((prev) => (prev === null ? 0 : (prev + 1) % greetingMessages.length));
  };

  return (
    <section className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-28 md:pt-36 pb-14">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Editorial Headline + Value Proposition */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono mb-6"
          >
            <span className="inline-flex items-center gap-2 text-[var(--accent-emerald)] font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Available for Hire
            </span>
            <span className="opacity-30">|</span>
            <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
              <MapPin size={12} className="text-[var(--accent-gold)]" />
              Pune, India {isClient && istTime ? `• ${istTime} IST` : ""}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl lg:text-[4.35rem] font-bold tracking-tight leading-[1.05]"
          >
            <span className="shimmer-text">Nitish Mohan</span>{" "}
            <span className="text-[var(--text-primary)]">Kudave</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-2xl sm:text-3xl lg:text-4xl mt-3"
          >
            <TypingAnimation />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-5 text-base md:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed"
          >
            Designing and shipping resilient full-stack platforms, AI-powered web tools, and
            cross-platform mobile experiences using{" "}
            <span className="text-[var(--accent-gold)] font-semibold">Python</span>,{" "}
            <span className="text-[var(--accent-coral)] font-semibold">Django</span>,{" "}
            <span className="text-[var(--accent-emerald)] font-semibold">React / Next.js</span>, and{" "}
            <span className="text-[var(--accent-gold)] font-semibold">Flutter</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mt-8"
          >
            <a href="/cv.pdf" download className="glow-button-filled inline-flex items-center gap-2">
              <ArrowDown size={16} /> Download CV
            </a>

            <a href="#projects" className="glow-button inline-flex items-center gap-2">
              <Sparkles size={15} className="text-[var(--accent-gold)]" /> View Live Work
            </a>

            <a href="#contact" className="glow-button inline-flex items-center gap-2">
              <Mail size={15} className="text-[var(--accent-coral)]" /> Get In Touch
            </a>
          </motion.div>

          {/* GitHub & Highlight Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-9 pt-6 border-t border-[var(--border-subtle)] w-full max-w-xl flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs font-mono text-[var(--text-secondary)]"
          >
            <a
              href="https://github.com/NitishKudave"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[var(--accent-gold)] transition-colors"
            >
              <GithubIcon size={14} />
              <span>@NitishKudave • 12 Public Repos</span>
              <ArrowUpRight size={12} />
            </a>
            <span className="opacity-30 hidden sm:inline">•</span>
            <span>3+ Yrs Production Experience</span>
            <span className="opacity-30 hidden sm:inline">•</span>
            <span>AWS &amp; CI/CD</span>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Avatar Card & Draggable 3D Sandbox Switcher */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          {/* Mode Toggle Pills */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] mb-5 shadow-md">
            <button
              type="button"
              onClick={() => setStageMode("avatar")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                stageMode === "avatar"
                  ? "bg-gradient-to-r from-amber-400 to-rose-400 text-[#14110b] font-bold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <UserCheck size={13} /> 3D Avatar
            </button>
            <button
              type="button"
              onClick={() => setStageMode("orbit3d")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                stageMode === "orbit3d"
                  ? "bg-gradient-to-r from-amber-400 to-rose-400 text-[#14110b] font-bold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Box size={13} /> Spin 3D Scene
            </button>
          </div>

          <AnimatePresence mode="wait">
            {stageMode === "avatar" ? (
              <motion.div
                key="avatar-stage"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-[390px]"
                style={{ perspective: 1100 }}
                onPointerMove={handleAvatarPointerMove}
                onPointerLeave={resetAvatarTilt}
              >
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative rounded-[28px] p-3 border border-[var(--border-strong)] bg-[#141318] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)]"
                >
                  {/* Warm Ambient Ring Glow */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-[30px] bg-gradient-to-br from-amber-400/25 via-rose-400/15 to-emerald-400/20 blur-xl opacity-70 -z-10"
                  />

                  <div className="relative aspect-square rounded-[20px] overflow-hidden border border-white/10">
                    <Image
                      src={avatarImg}
                      alt="3D Stylized Avatar of Nitish Mohan Kudave"
                      placeholder="blur"
                      priority
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0d0c10] via-[#0d0c10]/60 to-transparent" />

                    {/* Bottom Nameplate inside Card */}
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-mono text-amber-300">@NitishKudave</p>
                        <p className="text-sm font-bold text-white font-display">Full Stack Engineer</p>
                      </div>

                      <button
                        type="button"
                        onClick={triggerWave}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-400 text-[#14110b] hover:bg-amber-300 transition-transform active:scale-95 cursor-pointer shadow-lg"
                      >
                        <Hand size={13} /> Say Hi
                      </button>
                    </div>
                  </div>

                  {/* Floating 3D-depth Tech Satellites */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
                    style={{ transform: "translateZ(36px)" }}
                    className="hidden sm:flex absolute -top-4 -left-5 px-3 py-1.5 rounded-xl bg-[#191720]/95 border border-amber-400/35 text-xs font-mono text-amber-300 shadow-xl items-center gap-1.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    Python • Django
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
                    style={{ transform: "translateZ(42px)" }}
                    className="hidden sm:flex absolute -top-3 -right-5 px-3 py-1.5 rounded-xl bg-[#191720]/95 border border-rose-400/35 text-xs font-mono text-rose-300 shadow-xl items-center gap-1.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    Next.js • React
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    style={{ transform: "translateZ(34px)" }}
                    className="hidden sm:flex absolute -bottom-3 -left-4 px-3 py-1.5 rounded-xl bg-[#191720]/95 border border-emerald-400/35 text-xs font-mono text-emerald-300 shadow-xl items-center gap-1.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Flutter • AWS
                  </motion.div>

                  {/* Interactive Speech Bubble when clicking Say Hi */}
                  <AnimatePresence>
                    {waveIndex !== null && (
                      <motion.div
                        key={waveIndex}
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.9 }}
                        style={{ transform: "translateZ(50px)" }}
                        className="absolute top-4 left-4 right-4 px-3.5 py-2.5 rounded-xl bg-[#16141c]/95 border border-amber-400/50 text-xs text-amber-100 shadow-2xl"
                      >
                        <span className="font-semibold text-amber-400">Nitish says: </span>
                        {greetingMessages[waveIndex]}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="orbit3d-stage"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-[420px] h-[390px] rounded-[28px] border border-[var(--border-strong)] bg-[#111016] overflow-hidden cursor-grab active:cursor-grabbing shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)]"
              >
                <InteractiveScene interactive />
                <div className="pointer-events-none absolute bottom-3 inset-x-4 flex items-center justify-between text-[11px] font-mono text-amber-200/80">
                  <span>Interactive 3D Core</span>
                  <span>Drag to rotate • 60fps WebGL</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85 }}
        className="mt-14 flex justify-center"
      >
        <a
          href="#about"
          className="group flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--accent-gold)] transition-colors"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.25em]">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-7 h-10 rounded-full border border-[var(--border-subtle)] flex items-start justify-center p-2 group-hover:border-[var(--accent-gold)]"
          >
            <span className="w-1 h-2 rounded-full bg-[var(--accent-gold)]" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}

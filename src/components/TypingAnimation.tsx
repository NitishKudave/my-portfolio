"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const roles = [
  "Full Stack Developer",
  "Python & Django Architect",
  "Next.js & React Engineer",
  "Flutter Mobile Builder",
  "AWS & Cloud Engineer",
];

/** Smooth vertical morphing role switcher without layout jump. */
export default function TypingAnimation() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-[1.45em] overflow-hidden flex items-center justify-center lg:justify-start">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: 22, opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -22, opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 text-gradient font-bold"
        >
          <span>{roles[index]}</span>
          <motion.span
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="inline-block w-2 h-2 rounded-full bg-[var(--accent-emerald)] shadow-[0_0_10px_rgba(16,185,129,0.75)]"
          />
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

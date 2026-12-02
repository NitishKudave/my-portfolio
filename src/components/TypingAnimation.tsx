"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const roles = [
  "Full Stack Developer",
  "Python & Django Engineer",
  "Next.js & React Architect",
  "Flutter App Developer",
  "AWS Cloud Engineer",
];

/** Clean vertical role transition without blinking gimmicks. */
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
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-semibold text-[var(--accent)]"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

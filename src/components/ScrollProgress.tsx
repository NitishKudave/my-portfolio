"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Minimal top scroll progress line. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[9999] pointer-events-none bg-[var(--accent)]"
      style={{ scaleX }}
    />
  );
}

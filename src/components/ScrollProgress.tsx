"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** GPU-accelerated spring scroll progress bar across the top edge. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[9999] pointer-events-none bg-gradient-to-r from-amber-400 via-rose-400 to-emerald-400 shadow-[0_0_14px_rgba(245,158,11,0.55)]"
      style={{ scaleX }}
    />
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Subtle warm cursor aura on desktop pointers without hiding the native cursor. */
export default function MouseFollower() {
  const [visible, setVisible] = useState(false);
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 180);
      mouseY.set(e.clientY - 180);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 w-[360px] h-[360px] rounded-full pointer-events-none z-[1] hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
        opacity: visible ? 1 : 0,
        background:
          "radial-gradient(circle, rgba(245,158,11,0.09) 0%, rgba(251,113,133,0.04) 42%, transparent 72%)",
        filter: "blur(8px)",
      }}
      transition={{ opacity: { duration: 0.3 } }}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";

interface BlueprintCanvasProps {
  onPointerMoveCoord?: (coords: { x: number; y: number } | null) => void;
}

/**
 * Interactive Swiss drafting-grid canvas: renders precision hairline crosshairs
 * that gently pivot toward the user's cursor without heavy shaders or AI clichés.
 */
export default function BlueprintCanvas({ onPointerMoveCoord }: BlueprintCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const styles = getComputedStyle(document.documentElement);
      const baseColor = styles.getPropertyValue("--grid-dot").trim() || "rgba(20,21,23,0.16)";
      const accentColor = styles.getPropertyValue("--accent").trim() || "#c94a22";

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const step = 56;
      const cols = Math.floor(w / step);
      const rows = Math.floor(h / step);
      const offsetX = (w - cols * step) * 0.5;
      const offsetY = (h - rows * step) * 0.5;

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const px = offsetX + c * step;
          const py = offsetY + r * step;

          let angle = 0;
          let arm = 3.5;
          let isNear = false;

          if (pointer.active && !prefersReducedMotion) {
            const dx = pointer.x - px;
            const dy = pointer.y - py;
            const dist = Math.hypot(dx, dy);
            if (dist < 170) {
              const t = 1 - dist / 170;
              angle = Math.atan2(dy, dx) * t;
              arm = 3.5 + t * 3.5;
              isNear = dist < 96;
            }
          }

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(angle);
          ctx.strokeStyle = isNear ? accentColor : baseColor;
          ctx.globalAlpha = isNear ? 0.58 : 0.72;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-arm, 0);
          ctx.lineTo(arm, 0);
          ctx.moveTo(0, -arm);
          ctx.lineTo(0, arm);
          ctx.stroke();
          ctx.restore();
        }
      }
    };

    const scheduleDraw = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      onPointerMoveCoord?.({
        x: Math.max(0, Math.round(pointer.x)),
        y: Math.max(0, Math.round(pointer.y)),
      });
      scheduleDraw();
    };

    const handleLeave = () => {
      pointer.active = false;
      onPointerMoveCoord?.(null);
      scheduleDraw();
    };

    const observer = new MutationObserver(() => scheduleDraw());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    scheduleDraw();

    const parent = canvas.parentElement;
    window.addEventListener("resize", () => {
      resize();
      scheduleDraw();
    });
    parent?.addEventListener("pointermove", handleMove);
    parent?.addEventListener("pointerleave", handleLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", handleMove);
      parent?.removeEventListener("pointerleave", handleLeave);
    };
  }, [onPointerMoveCoord]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

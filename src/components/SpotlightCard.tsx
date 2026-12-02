"use client";

import type { ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

/** Clean architectural card surface with crisp border and hover elevation. */
export default function SpotlightCard({ children, className = "", onClick }: SpotlightCardProps) {
  return (
    <div onClick={onClick} className={`studio-card rounded-2xl ${className}`}>
      {children}
    </div>
  );
}

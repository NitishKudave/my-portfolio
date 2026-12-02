"use client";

import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });

/** Client boundary for dynamic ambient 3D scene in the hero backdrop. */
export default function SceneWrapper() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-80" aria-hidden="true">
      <Scene interactive={false} />
    </div>
  );
}

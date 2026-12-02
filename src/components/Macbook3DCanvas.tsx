"use client";

import { Suspense, useCallback, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Html, OrbitControls } from "@react-three/drei";
import { Macbook, MacbookStage } from "rigged-macbook-3d";
import * as THREE from "three";
import { useTheme } from "@/components/ThemeProvider";

interface ScreenRig {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
}

function createScreenRig(): ScreenRig {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 800;
  const ctx = canvas.getContext("2d")!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return { canvas, ctx, texture };
}

function drawLiveScreen(
  ctx: CanvasRenderingContext2D,
  t: number,
  avatarImg: HTMLImageElement | null
) {
  const w = 1280;
  const h = 800;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0b1120");
  bg.addColorStop(0.55, "#111827");
  bg.addColorStop(1, "#0f172a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(280, 320, 20, 280, 320, 340);
  glow.addColorStop(0, "rgba(59, 130, 246, 0.25)");
  glow.addColorStop(1, "rgba(59, 130, 246, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Top macOS bar
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.fillRect(0, 0, w, 52);
  const dots = ["#ef4444", "#f59e0b", "#22c55e"];
  dots.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(36 + idx * 26, 26, 8, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 20px monospace";
  ctx.fillText("nitishkudave.qzz.io — Full Stack Studio", 130, 33);

  // Left card: 3D Avatar + Identity
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  ctx.strokeStyle = "rgba(148,163,184,0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(48, 92, 430, 656, 24);
  ctx.fill();
  ctx.stroke();

  if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(76, 120, 374, 374, 20);
    ctx.clip();
    ctx.drawImage(avatarImg, 76, 120, 374, 374);
    ctx.restore();
  } else {
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.roundRect(76, 120, 374, 374, 20);
    ctx.fill();
  }

  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 32px system-ui, sans-serif";
  ctx.fillText("Nitish Mohan Kudave", 76, 548);

  ctx.fillStyle = "#60a5fa";
  ctx.font = "600 22px system-ui, sans-serif";
  ctx.fillText("Full Stack Engineer", 76, 586);

  ctx.fillStyle = "rgba(34, 197, 94, 0.14)";
  ctx.beginPath();
  ctx.roundRect(76, 618, 250, 44, 22);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(102, 640, 6, 0, Math.PI * 2);
  ctx.fillStyle = "#22c55e";
  ctx.fill();
  ctx.fillStyle = "#86efac";
  ctx.font = "500 18px monospace";
  ctx.fillText("Available • Pune, IN", 120, 646);

  const badges = ["Python", "Django", "Next.js", "Flutter"];
  badges.forEach((b, i) => {
    const bx = 76 + i * 94;
    ctx.fillStyle = "rgba(59,130,246,0.16)";
    ctx.beginPath();
    ctx.roundRect(bx, 682, 84, 34, 8);
    ctx.fill();
    ctx.fillStyle = "#bfdbfe";
    ctx.font = "500 16px monospace";
    ctx.fillText(b, bx + 11, 704);
  });

  // Right Panel: Live Animated Code
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.strokeStyle = "rgba(148,163,184,0.18)";
  ctx.beginPath();
  ctx.roundRect(508, 92, 724, 420, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 18px monospace";
  ctx.fillText("architecture.ts", 542, 134);

  const codeLines = [
    ["export const", " engineer = {"],
    ["  name:", ' "Nitish Mohan Kudave",'],
    ["  experience:", ' "3+ Years Production",'],
    ["  backend:", ' ["Python", "Django", "DRF"],'],
    ["  frontend:", ' ["React.js", "Next.js", "Flutter"],'],
    ["  cloud:", ' ["AWS", "Docker", "PostgreSQL"],'],
    ["  uptime:", ' "99.9% Verified APIs",'],
    ["};", ""],
  ];

  const revealedChars = Math.floor(((t * 38) % 340) + 120);
  let consumed = 0;

  codeLines.forEach(([kw, rest], idx) => {
    const y = 192 + idx * 38;
    ctx.fillStyle = "#475569";
    ctx.font = "500 18px monospace";
    ctx.fillText(`${idx + 1}`, 538, y);

    const full = kw + rest;
    const take = Math.max(0, Math.min(full.length, revealedChars - consumed));
    consumed += full.length;

    const kwPart = full.slice(0, Math.min(take, kw.length));
    const restPart = take > kw.length ? full.slice(kw.length, take) : "";

    ctx.font = "500 20px monospace";
    ctx.fillStyle = "#60a5fa";
    ctx.fillText(kwPart, 578, y);
    const kwWidth = ctx.measureText(kwPart).width;

    ctx.fillStyle = idx === 0 || idx === 7 ? "#e2e8f0" : "#86efac";
    ctx.fillText(restPart, 578 + kwWidth, y);

    if (take > 0 && take < full.length && Math.sin(t * 7) > 0) {
      const rw = ctx.measureText(restPart).width;
      ctx.fillStyle = "#3b82f6";
      ctx.fillRect(580 + kwWidth + rw, y - 18, 10, 22);
    }
  });

  // Bottom Right KPI Cards
  const kpis = [
    { label: "EXPERIENCE", val: "3+ Yrs", sub: "Full Stack" },
    { label: "REPOSITORIES", val: "12+", sub: "GitHub Live" },
    { label: "USERS SERVED", val: "1,000+", sub: "Production" },
  ];
  kpis.forEach((k, idx) => {
    const x = 508 + idx * 248;
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    ctx.strokeStyle = "rgba(148,163,184,0.18)";
    ctx.beginPath();
    ctx.roundRect(x, 540, 228, 208, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 15px monospace";
    ctx.fillText(k.label, x + 24, 584);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 44px system-ui, sans-serif";
    ctx.fillText(k.val, x + 24, 654);

    ctx.fillStyle = "#60a5fa";
    ctx.font = "500 17px monospace";
    ctx.fillText(k.sub, x + 24, 704);
  });
}

function MacbookLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 px-4 py-2.5 rounded-xl bg-white/90 border border-slate-200 shadow-sm text-xs font-mono text-slate-600 whitespace-nowrap">
        <span className="w-4 h-4 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
        <span>Loading 3D MacBook...</span>
      </div>
    </Html>
  );
}

function AnimatedMacbook({ isOpen }: { isOpen: boolean }) {
  const macbookRef = useRef<THREE.Group>(null);
  const screenRigRef = useRef<ScreenRig | null>(null);
  const avatarImgRef = useRef<HTMLImageElement | null>(null);
  const openProgressRef = useRef(0.05);
  const targetOpenRef = useRef(isOpen ? 1 : 0);

  useEffect(() => {
    targetOpenRef.current = isOpen ? 1 : 0;
  }, [isOpen]);

  const bindScreenTexture = useCallback(() => {
    const root = macbookRef.current;
    if (!root) return;
    if (!screenRigRef.current) {
      screenRigRef.current = createScreenRig();
    }
    const screenMesh = root.getObjectByName("Screen") as THREE.Mesh | undefined;
    if (screenMesh && screenMesh.material instanceof THREE.MeshBasicMaterial) {
      drawLiveScreen(screenRigRef.current.ctx, 1, avatarImgRef.current);
      screenMesh.material.map = screenRigRef.current.texture;
      screenMesh.material.needsUpdate = true;
    }
  }, []);

  useEffect(() => {
    if (!screenRigRef.current) {
      screenRigRef.current = createScreenRig();
    }
    const img = new window.Image();
    img.src = "/images/avatar.jpg";
    avatarImgRef.current = img;
    bindScreenTexture();

    return () => {
      screenRigRef.current?.texture.dispose();
      screenRigRef.current = null;
    };
  }, [bindScreenTexture]);

  useFrame((state, delta) => {
    const target = targetOpenRef.current;
    openProgressRef.current = THREE.MathUtils.lerp(
      openProgressRef.current,
      target,
      Math.min(1, delta * 3.8)
    );

    const rig = screenRigRef.current;
    if (rig) {
      drawLiveScreen(rig.ctx, state.clock.getElapsedTime(), avatarImgRef.current);
      rig.texture.needsUpdate = true;
    }
  });

  return (
    <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.18}>
      <group position={[0, -0.35, 0]} rotation={[0.16, -0.36, 0]} scale={0.78}>
        <Macbook
          ref={macbookRef}
          modelSrc="/models/macbook-rigged.glb"
          onLoad={bindScreenTexture}
          frameDriver={() => ({
            open: openProgressRef.current,
            brightness: Math.max(0.1, openProgressRef.current),
          })}
        />
      </group>
    </Float>
  );
}

/** Interactive 3D Space Black MacBook Pro M3 showcase with live avatar screen. */
export default function Macbook3DCanvas({ isOpen }: { isOpen: boolean }) {
  const { theme } = useTheme();

  return (
    <MacbookStage
      lighting={theme === "dark" ? "studio-dark" : "studio-light"}
      camera={{ position: [0, 0.35, 5.4], fov: 32 }}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={<MacbookLoader />}>
        <AnimatedMacbook isOpen={isOpen} />
        <ContactShadows
          position={[0, -1.05, 0]}
          opacity={0.32}
          scale={7}
          blur={2.4}
          far={3}
        />
      </Suspense>

      <OrbitControls
        target={[0, -0.1, 0]}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4.5}
        maxPolarAngle={Math.PI / 1.85}
      />
    </MacbookStage>
  );
}

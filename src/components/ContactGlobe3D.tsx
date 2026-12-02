"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function NetworkGlobe() {
  const globeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.getElapsedTime() * 0.14;
    }
  });

  return (
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.2}>
      <group ref={globeRef}>
        <mesh>
          <sphereGeometry args={[1.52, 36, 36]} />
          <meshStandardMaterial color="#dbeafe" metalness={0.25} roughness={0.45} />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[1.56, 3]} />
          <meshStandardMaterial color="#2563eb" wireframe transparent opacity={0.35} />
        </mesh>

        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[2.0, 0.015, 16, 100]} />
          <meshStandardMaterial color="#60a5fa" metalness={0.6} roughness={0.25} />
        </mesh>

        <mesh rotation={[-Math.PI / 3.1, -0.4, 0]}>
          <torusGeometry args={[2.2, 0.012, 16, 100]} />
          <meshStandardMaterial color="#a78bfa" metalness={0.6} roughness={0.25} />
        </mesh>

        <mesh position={[1.02, 0.55, 1.02]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#16a34a" emissive="#22c55e" emissiveIntensity={1.1} />
        </mesh>
      </group>
    </Float>
  );
}

/** Interactive draggable 3D Globe widget floating over a soft pastel backdrop. */
export default function ContactGlobe3D() {
  return (
    <div
      className="w-full h-60 sm:h-64 relative rounded-xl border border-[var(--border-subtle)] overflow-hidden cursor-grab active:cursor-grabbing"
      style={{ background: "var(--stage-bg)" }}
    >
      <Canvas camera={{ position: [0, 0, 5.1], fov: 45 }} dpr={[1, 1.75]} gl={{ alpha: true }}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[5, 5, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-5, -4, 3]} intensity={0.8} color="#93c5fd" />

        <NetworkGlobe />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.7} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2.5 right-3 text-[10px] font-mono text-[var(--text-secondary)] bg-[var(--surface)] backdrop-blur-sm px-2.5 py-1 rounded-md border border-[var(--border-subtle)]">
        Drag to spin 3D globe
      </div>
    </div>
  );
}

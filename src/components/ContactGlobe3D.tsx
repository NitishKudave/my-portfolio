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
          <sphereGeometry args={[1.55, 36, 36]} />
          <meshStandardMaterial color="#161b26" metalness={0.55} roughness={0.4} />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[1.59, 3]} />
          <meshStandardMaterial
            color="#60a5fa"
            wireframe
            transparent
            opacity={0.38}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[2.02, 0.012, 16, 100]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
        </mesh>

        <mesh rotation={[-Math.PI / 3.1, -0.4, 0]}>
          <torusGeometry args={[2.22, 0.01, 16, 100]} />
          <meshStandardMaterial color="#3b82f6" metalness={0.7} roughness={0.25} />
        </mesh>

        {/* Location Beacon (Pune, India) */}
        <mesh position={[1.05, 0.55, 1.05]}>
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={1.4} />
        </mesh>
      </group>
    </Float>
  );
}

/** Interactive draggable 3D Globe widget inside its own framed canvas. */
export default function ContactGlobe3D() {
  return (
    <div className="w-full h-60 sm:h-64 relative rounded-xl bg-[#0e1118] border border-[var(--border-subtle)] overflow-hidden cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5.1], fov: 45 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-5, -4, 3]} intensity={0.8} color="#3b82f6" />

        <NetworkGlobe />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.7} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2.5 right-3 text-[10px] font-mono text-slate-300 bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
        Drag to spin 3D globe
      </div>
    </div>
  );
}

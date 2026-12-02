"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function NetworkGlobe() {
  const globeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.getElapsedTime() * 0.16;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
      <group ref={globeRef}>
        {/* Inner Obsidian Sphere */}
        <mesh>
          <sphereGeometry args={[1.55, 36, 36]} />
          <meshStandardMaterial
            color="#19171f"
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>

        {/* Golden Geodesic Wireframe Mesh */}
        <mesh>
          <icosahedronGeometry args={[1.59, 3]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Equatorial & Inclined Orbit Rings */}
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.015, 16, 100]} />
          <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.65} />
        </mesh>

        <mesh rotation={[-Math.PI / 3.1, -0.4, 0]}>
          <torusGeometry args={[2.25, 0.012, 16, 100]} />
          <meshStandardMaterial color="#fb7185" emissive="#e11d48" emissiveIntensity={0.5} />
        </mesh>

        {/* Emerald Location Beacon (Pune, India Node) */}
        <mesh position={[1.05, 0.55, 1.05]}>
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.6} />
        </mesh>
      </group>
    </Float>
  );
}

/** Interactive draggable 3D Globe widget for the Contact section. */
export default function ContactGlobe3D() {
  return (
    <div className="w-full h-64 sm:h-72 relative cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5.1], fov: 45 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[5, 5, 5]} intensity={1.6} color="#fde68a" />
        <pointLight position={[-5, -4, 3]} intensity={0.9} color="#fb7185" />

        <Sparkles count={45} scale={6} size={2} speed={0.3} opacity={0.55} color="#fbbf24" />
        <NetworkGlobe />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 right-3 text-[10px] font-mono text-[var(--text-muted)] bg-[var(--surface)] px-2.5 py-1 rounded-full border border-[var(--border-subtle)]">
        Drag to spin 3D globe
      </div>
    </div>
  );
}

"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function SculpturalCore({ interactive }: { interactive: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const satGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const px = interactive ? 0 : state.pointer.x * 0.35;
    const py = interactive ? 0 : state.pointer.y * 0.25;

    if (outerRef.current) {
      outerRef.current.rotation.x = THREE.MathUtils.lerp(outerRef.current.rotation.x, py + t * 0.16, 0.06);
      outerRef.current.rotation.y = THREE.MathUtils.lerp(outerRef.current.rotation.y, px + t * 0.22, 0.06);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.35) * 0.25;
      ring1Ref.current.rotation.y = t * 0.28;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI * 0.28 + Math.cos(t * 0.3) * 0.22;
      ring2Ref.current.rotation.z = -t * 0.22;
    }
    if (satGroupRef.current) {
      satGroupRef.current.rotation.y = t * 0.25;
      satGroupRef.current.rotation.z = Math.sin(t * 0.2) * 0.12;
    }
  });

  const posX = interactive ? 0 : 1.45;

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
      <group position={[posX, 0, -0.4]}>
        {/* Liquid Amber Distorted Core */}
        <mesh>
          <icosahedronGeometry args={[1.05, 5]} />
          <MeshDistortMaterial
            color="#f59e0b"
            emissive="#b45309"
            emissiveIntensity={0.45}
            roughness={0.22}
            metalness={0.78}
            distort={0.34}
            speed={2.2}
          />
        </mesh>

        {/* Outer Geodesic Wireframe Cage */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Gyroscope Rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.25, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={0.55}
            transparent
            opacity={0.48}
          />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.7, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#fb7185"
            emissive="#fb7185"
            emissiveIntensity={0.45}
            transparent
            opacity={0.38}
          />
        </mesh>

        {/* Orbiting 3D Polyhedra Satellites */}
        <group ref={satGroupRef}>
          <RoundedBox args={[0.32, 0.32, 0.32]} radius={0.06} position={[2.25, 0.35, 0.2]}>
            <meshStandardMaterial color="#fbbf24" metalness={0.75} roughness={0.2} emissive="#d97706" emissiveIntensity={0.35} />
          </RoundedBox>

          <mesh position={[-2.15, -0.4, 0.6]}>
            <octahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color="#34d399" metalness={0.7} roughness={0.22} emissive="#059669" emissiveIntensity={0.4} />
          </mesh>

          <mesh position={[0.4, 1.9, -1.2]}>
            <dodecahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial color="#fb7185" metalness={0.7} roughness={0.22} emissive="#e11d48" emissiveIntensity={0.35} />
          </mesh>

          <mesh position={[-0.6, -1.85, -1.0]} rotation={[0.6, 0.4, 0]}>
            <torusGeometry args={[0.22, 0.07, 16, 40]} />
            <meshStandardMaterial color="#e7e5e4" metalness={0.85} roughness={0.18} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function Scene({ interactive = false }: { interactive?: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, interactive ? 5.6 : 6.4], fov: 45 }} dpr={[1, 1.75]}>
      <ambientLight intensity={0.48} />
      <directionalLight position={[6, 8, 6]} intensity={1.8} color="#fde68a" />
      <pointLight position={[-7, -5, 5]} intensity={1.1} color="#fb7185" />
      <pointLight position={[4, -4, -4]} intensity={0.8} color="#34d399" />

      <Sparkles
        count={interactive ? 90 : 65}
        scale={interactive ? 7 : 10}
        size={2.4}
        speed={0.35}
        opacity={0.55}
        color="#fbbf24"
      />

      <SculpturalCore interactive={interactive} />

      {interactive && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.2}
        />
      )}
    </Canvas>
  );
}

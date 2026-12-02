"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function SculpturalCore() {
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const satGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cageRef.current) {
      cageRef.current.rotation.x = t * 0.14;
      cageRef.current.rotation.y = t * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.35) * 0.2;
      ring1Ref.current.rotation.y = t * 0.24;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI * 0.26 + Math.cos(t * 0.28) * 0.18;
      ring2Ref.current.rotation.z = -t * 0.18;
    }
    if (satGroupRef.current) {
      satGroupRef.current.rotation.y = t * 0.22;
    }
  });

  return (
    <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.35}>
      <group>
        {/* Brushed Cobalt & Titanium Core */}
        <mesh>
          <icosahedronGeometry args={[1.08, 5]} />
          <MeshDistortMaterial
            color="#2563eb"
            emissive="#1e3a8a"
            emissiveIntensity={0.25}
            roughness={0.22}
            metalness={0.82}
            distort={0.26}
            speed={1.8}
          />
        </mesh>

        {/* Precision Silver Geodesic Cage */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#cbd5e1"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Minimal Orbital Rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.18, 0.012, 16, 120]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.56, 0.01, 16, 120]} />
          <meshStandardMaterial color="#3b82f6" metalness={0.7} roughness={0.25} />
        </mesh>

        {/* Clean Geometric Satellites */}
        <group ref={satGroupRef}>
          <RoundedBox args={[0.28, 0.28, 0.28]} radius={0.05} position={[2.18, 0.3, 0.2]}>
            <meshStandardMaterial color="#f8fafc" metalness={0.8} roughness={0.18} />
          </RoundedBox>
          <mesh position={[-2.05, -0.35, 0.55]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#3b82f6" metalness={0.75} roughness={0.2} />
          </mesh>
          <mesh position={[0.35, 1.85, -1.1]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.82} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

/** Interactive WebGL sculptural canvas contained cleanly inside its studio frame. */
export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5.4], fov: 45 }} dpr={[1, 1.75]}>
      <ambientLight intensity={0.65} />
      <directionalLight position={[6, 8, 6]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-6, -4, 4]} intensity={0.9} color="#60a5fa" />
      <pointLight position={[4, -4, -4]} intensity={0.6} color="#94a3b8" />

      <SculpturalCore />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.0} />
    </Canvas>
  );
}

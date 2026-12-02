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
        <mesh>
          <icosahedronGeometry args={[1.05, 5]} />
          <MeshDistortMaterial
            color="#3b82f6"
            emissive="#1d4ed8"
            emissiveIntensity={0.18}
            roughness={0.25}
            metalness={0.65}
            distort={0.24}
            speed={1.8}
          />
        </mesh>

        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.52, 1]} />
          <meshStandardMaterial color="#64748b" wireframe transparent opacity={0.35} />
        </mesh>

        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.12, 0.014, 16, 120]} />
          <meshStandardMaterial color="#60a5fa" metalness={0.7} roughness={0.25} />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.5, 0.012, 16, 120]} />
          <meshStandardMaterial color="#a78bfa" metalness={0.7} roughness={0.25} />
        </mesh>

        <group ref={satGroupRef}>
          <RoundedBox args={[0.28, 0.28, 0.28]} radius={0.05} position={[2.12, 0.3, 0.2]}>
            <meshStandardMaterial color="#f8fafc" metalness={0.6} roughness={0.2} />
          </RoundedBox>
          <mesh position={[-2.0, -0.35, 0.55]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#34d399" metalness={0.55} roughness={0.25} />
          </mesh>
          <mesh position={[0.35, 1.8, -1.05]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#fb7185" metalness={0.55} roughness={0.25} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

/** Interactive WebGL sculptural canvas rendered over transparent soft pastel backdrop. */
export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5.3], fov: 45 }} dpr={[1, 1.75]} gl={{ alpha: true }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 8, 6]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-6, -4, 4]} intensity={0.9} color="#93c5fd" />
      <pointLight position={[4, -4, -4]} intensity={0.7} color="#fda4af" />

      <SculpturalCore />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.0} />
    </Canvas>
  );
}

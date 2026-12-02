"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Html,
  OrbitControls,
  useAnimations,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

export type AvatarMotion = "idle" | "talk" | "dance";

function AvatarLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 px-4 py-2.5 rounded-xl bg-white/90 border border-slate-200 shadow-sm text-xs font-mono text-slate-600 whitespace-nowrap">
        <span className="w-4 h-4 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
        <span>Loading 3D Avatar...</span>
      </div>
    </Html>
  );
}

function AvatarModel({ motionMode }: { motionMode: AvatarMotion }) {
  const groupRef = useRef<THREE.Group>(null);
  const avatarGltf = useGLTF("/models/avatar3d.glb");
  const idleGltf = useGLTF("/models/rpm_idle.glb");
  const exprGltf = useGLTF("/models/rpm_expr.glb");
  const danceGltf = useGLTF("/models/rpm_dance.glb");

  const clips = useMemo(() => {
    const out: THREE.AnimationClip[] = [];
    if (idleGltf.animations[0]) {
      const c = idleGltf.animations[0].clone();
      c.name = "idle";
      out.push(c);
    }
    if (exprGltf.animations[0]) {
      const c = exprGltf.animations[0].clone();
      c.name = "talk";
      out.push(c);
    }
    if (danceGltf.animations[0]) {
      const c = danceGltf.animations[0].clone();
      c.name = "dance";
      out.push(c);
    }
    return out;
  }, [idleGltf.animations, exprGltf.animations, danceGltf.animations]);

  const { actions } = useAnimations(clips, groupRef);

  useEffect(() => {
    const action = actions[motionMode];
    if (!action) return;
    action.reset().fadeIn(0.35).play();
    return () => {
      action.fadeOut(0.35);
    };
  }, [actions, motionMode]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetRotY = state.pointer.x * 0.24;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.04
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.96, 0]} scale={1.06}>
      <primitive object={avatarGltf.scene} />
    </group>
  );
}

/** Interactive 3D animated Ready Player Me humanoid avatar canvas. */
export default function Avatar3DCanvas({ motionMode }: { motionMode: AvatarMotion }) {
  return (
    <Canvas
      camera={{ position: [0, 0.22, 3.15], fov: 36 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true }}
    >
      {/* Crisp 3-Point Studio Lighting */}
      <ambientLight intensity={1.05} />
      <hemisphereLight args={["#ffffff", "#cbd5e1", 0.9]} />
      <directionalLight position={[2.5, 4, 4]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-3, 2, -2]} intensity={0.75} color="#93c5fd" />
      <pointLight position={[0, 2.5, -3]} intensity={0.8} color="#fde68a" />

      <Suspense fallback={<AvatarLoader />}>
        <AvatarModel motionMode={motionMode} />
        {/* Subtle studio pedestal ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.97, 0]}>
          <ringGeometry args={[0.48, 0.56, 64]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.35} />
        </mesh>
        <ContactShadows
          position={[0, -0.97, 0]}
          opacity={0.35}
          scale={3.5}
          blur={2.2}
          far={2}
        />
      </Suspense>

      <OrbitControls
        target={[0, 0.05, 0]}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.95}
      />
    </Canvas>
  );
}

useGLTF.preload("/models/avatar3d.glb");
useGLTF.preload("/models/rpm_idle.glb");
useGLTF.preload("/models/rpm_expr.glb");
useGLTF.preload("/models/rpm_dance.glb");

"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Builds a procedural studio softbox environment map so liquid-chrome and
 * titanium surfaces reflect crisp studio light strips instead of flat grey.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer, isDark: boolean) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(isDark ? 0x06080c : 0xeef2f6);

  const addPanel = (
    w: number,
    h: number,
    color: number,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const col = new THREE.Color(color).multiplyScalar(intensity);
    const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Overhead studio softbox
  addPanel(14, 6, 0xffffff, isDark ? 4.2 : 2.6, [0, 8, 2]);
  // Crisp side rim strip (cool silver)
  addPanel(5, 12, 0xdceeff, isDark ? 3.8 : 2.4, [-9, 2, 4]);
  // Signature emerald-teal accent rim strip
  addPanel(4, 10, isDark ? 0x14d49f : 0x059669, isDark ? 4.4 : 2.0, [9, -1, 3]);
  // Back edge highlight
  addPanel(10, 4, 0xffffff, isDark ? 2.8 : 2.0, [0, -6, -8]);
  // Lower subtle fill bounce
  addPanel(12, 12, isDark ? 0x16202e : 0xcbd5e1, 1.1, [0, -8, 4]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return rt;
}

function createCircleSprite() {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

/**
 * Full-viewport hardware-accelerated 3D liquid-titanium sculpture with
 * cursor parallax, scroll choreography, and drag-to-rotate inertia.
 */
export default function SpatialScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, 7.2);

    const getIsDark = () => document.documentElement.getAttribute("data-theme") !== "light";
    let isDark = getIsDark();
    let envRT = createStudioEnvironment(renderer, isDark);
    scene.environment = envRT.texture;

    // ── Studio Lights ──
    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.25 : 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 2.2 : 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(isDark ? 0x14d49f : 0x059669, isDark ? 28 : 10, 22);
    rimLight.position.set(-4.5, 1.5, 3.2);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x8ec5ff, isDark ? 12 : 6, 20);
    fillLight.position.set(4.5, -2.5, 2.5);
    scene.add(fillLight);

    // ── Hero Sculpture Root ──
    const root = new THREE.Group();
    scene.add(root);

    // 1. High-res INDEXED sphere for buttery-smooth liquid-titanium shading (zero flat facets!)
    const coreGeo = new THREE.SphereGeometry(1.02, 88, 64);
    const posAttr = coreGeo.getAttribute("position") as THREE.BufferAttribute;
    const basePositions = new Float32Array(posAttr.array.length);
    basePositions.set(posAttr.array);

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0xdbe4ee : 0xb8c4d4,
      metalness: isDark ? 0.96 : 0.86,
      roughness: isDark ? 0.11 : 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.55,
      iridescenceIOR: 1.38,
      envMapIntensity: isDark ? 1.65 : 1.25,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    // 2. Sculpted outer chamfered brushed-titanium ring
    const ring1Geo = new THREE.TorusGeometry(1.52, 0.026, 28, 160);
    const ring1Mat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0xe5ebf2 : 0x475569,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.85,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    root.add(ring1);

    // 3. Precision emerald-teal signal ring
    const ring2Geo = new THREE.TorusGeometry(1.82, 0.015, 20, 180);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x14d49f : 0x059669,
      emissive: isDark ? 0x0ea67d : 0x047857,
      emissiveIntensity: isDark ? 1.0 : 0.25,
      metalness: 0.85,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.24, 0);
    root.add(ring2);

    // 4. Delicate outer architectural wireframe halo
    const cageGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x94a3b8 : 0x475569,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.09 : 0.08,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    root.add(cage);

    // 5. Orbiting precision satellites
    const satGroup = new THREE.Group();
    const satMatDark = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x1e293b : 0x334155,
      metalness: 0.92,
      roughness: 0.15,
      clearcoat: 1,
    });
    const satMatAccent = new THREE.MeshStandardMaterial({
      color: isDark ? 0x14d49f : 0x059669,
      emissive: isDark ? 0x14d49f : 0x059669,
      emissiveIntensity: isDark ? 1.1 : 0.3,
      metalness: 0.5,
      roughness: 0.25,
    });

    const sat1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), satMatAccent);
    sat1.position.set(1.82, 0.18, 0);
    satGroup.add(sat1);

    const sat2 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 20, 20), satMatDark);
    sat2.position.set(-1.52, -0.32, 0.4);
    satGroup.add(sat2);

    const sat3 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), ring1Mat);
    sat3.position.set(0.5, 1.44, -0.4);
    satGroup.add(sat3);

    const sat4 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), ring1Mat);
    sat4.position.set(-0.82, -1.35, -0.32);
    satGroup.add(sat4);
    root.add(satGroup);

    // 6. Floating depth motes
    const sprite = createCircleSprite();
    const count = 190;
    const pPos = new Float32Array(count * 3);
    const pCol = new Float32Array(count * 3);
    const accentRGB = new THREE.Color(isDark ? 0x14d49f : 0x059669);
    const baseRGB = new THREE.Color(isDark ? 0xb8c4d4 : 0x475569);

    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      pPos[i * 3 + 2] = r * Math.cos(phi) - 1.5;

      const c = i % 5 === 0 ? accentRGB : baseRGB;
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.065,
      map: sprite || undefined,
      vertexColors: true,
      transparent: true,
      opacity: isDark ? 0.5 : 0.28,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── Interaction State (Pointer Parallax + Drag Inertia + Scroll) ──
    const state = {
      pointerX: 0,
      pointerY: 0,
      dragX: 0,
      dragY: 0,
      velX: 0,
      velY: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
      scrollProgress: 0,
      smoothScroll: 0,
    };

    const onPointerMove = (e: PointerEvent) => {
      state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      state.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
      if (state.dragging) {
        const dx = e.clientX - state.lastX;
        const dy = e.clientY - state.lastY;
        state.velY = dx * 0.008;
        state.velX = dy * 0.008;
        state.dragY += state.velY;
        state.dragX += state.velX;
        state.lastX = e.clientX;
        state.lastY = e.clientY;
      }
    };

    const onDragStart = (e: Event) => {
      const ce = e as CustomEvent<{ clientX: number; clientY: number }>;
      state.dragging = true;
      state.lastX = ce.detail.clientX;
      state.lastY = ce.detail.clientY;
    };

    const onPointerUp = () => {
      state.dragging = false;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      state.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    };

    const applyTheme = () => {
      isDark = getIsDark();
      const nextEnv = createStudioEnvironment(renderer, isDark);
      envRT.dispose();
      envRT = nextEnv;
      scene.environment = envRT.texture;

      ambient.intensity = isDark ? 0.25 : 0.65;
      keyLight.intensity = isDark ? 2.2 : 1.8;
      rimLight.color.setHex(isDark ? 0x14d49f : 0x059669);
      rimLight.intensity = isDark ? 28 : 10;
      fillLight.intensity = isDark ? 12 : 6;
      coreMat.color.setHex(isDark ? 0xdbe4ee : 0xb8c4d4);
      coreMat.metalness = isDark ? 0.96 : 0.86;
      coreMat.envMapIntensity = isDark ? 1.65 : 1.25;
      ring1Mat.color.setHex(isDark ? 0xe2e8f0 : 0x475569);
      ring2Mat.color.setHex(isDark ? 0x14d49f : 0x059669);
      ring2Mat.emissive.setHex(isDark ? 0x0ea67d : 0x047857);
      ring2Mat.emissiveIntensity = isDark ? 0.95 : 0.25;
      cageMat.color.setHex(isDark ? 0x94a3b8 : 0x475569);
      cageMat.opacity = isDark ? 0.12 : 0.1;
      satMatAccent.color.setHex(isDark ? 0x14d49f : 0x059669);
      satMatAccent.emissive.setHex(isDark ? 0x14d49f : 0x059669);
      satMatAccent.emissiveIntensity = isDark ? 1.1 : 0.3;
      pMat.opacity = isDark ? 0.5 : 0.28;
    };

    const observer = new MutationObserver(applyTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("spatial-drag-start", onDragStart);
    onScroll();

    // Place sculpture directly at its Hero target on frame 1 (no initial slide from center)
    const initWide = window.innerWidth >= 1024;
    state.smoothScroll = state.scrollProgress;
    root.position.set(initWide ? 2.15 : 0, initWide ? 0.02 : -0.55, initWide ? 0 : -2.2);
    root.scale.setScalar(initWide ? 0.92 : 0.62);

    // ── Render Loop ──
    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

      if (!state.dragging) {
        state.dragX += state.velX;
        state.dragY += state.velY;
        state.velX *= 0.94;
        state.velY *= 0.94;
      }

      state.smoothScroll += (state.scrollProgress - state.smoothScroll) * 0.08;
      const s = state.smoothScroll;

      // Keep sculpture cleanly framed in Hero right half on desktop; softer & lower on mobile
      const isWide = window.innerWidth >= 1024;
      const heroX = isWide ? 2.15 : 0;
      const targetX = THREE.MathUtils.lerp(heroX, isWide ? -0.35 : 0, Math.min(1, s * 1.6));
      const targetY =
        THREE.MathUtils.lerp(isWide ? 0.02 : -0.55, 0.18, s) + Math.sin(t * 0.7) * 0.07;
      const targetZ = THREE.MathUtils.lerp(isWide ? 0 : -2.2, -3.2, Math.min(1, s * 1.4));
      const targetScale = THREE.MathUtils.lerp(isWide ? 0.92 : 0.62, isWide ? 0.78 : 0.56, s);

      root.position.x = THREE.MathUtils.lerp(root.position.x, targetX, 0.08);
      root.position.y = THREE.MathUtils.lerp(root.position.y, targetY, 0.08);
      root.position.z = THREE.MathUtils.lerp(root.position.z, targetZ, 0.08);
      root.scale.setScalar(THREE.MathUtils.lerp(root.scale.x, targetScale, 0.08));

      // Smooth organic rotation + scroll choreography + drag inertia
      root.rotation.y = t * 0.14 + state.dragY + s * Math.PI * 1.6 + state.pointerX * 0.24;
      root.rotation.x = Math.sin(t * 0.22) * 0.12 + state.dragX + state.pointerY * -0.16;

      // Counter-rotating precision rings & cage
      ring1.rotation.z = t * 0.22;
      ring2.rotation.y = -t * 0.26;
      ring2.rotation.z = t * 0.12;
      cage.rotation.y = -t * 0.08;
      cage.rotation.x = t * 0.06;
      satGroup.rotation.y = t * 0.34;
      satGroup.rotation.z = Math.sin(t * 0.3) * 0.18;

      // Smooth liquid-mercury vertex wave (indexed sphere keeps silky smooth normals)
      if (!prefersReducedMotion) {
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const by = basePositions[i + 1];
          const bz = basePositions[i + 2];
          const wave =
            Math.sin(bx * 2.2 + t * 1.05) *
              Math.cos(by * 1.85 - t * 0.8) *
              0.11 +
            Math.sin(bz * 2.9 + t * 1.25) * 0.04;
          const factor = 1 + wave;
          arr[i] = bx * factor;
          arr[i + 1] = by * factor;
          arr[i + 2] = bz * factor;
        }
        posAttr.needsUpdate = true;
        coreGeo.computeVertexNormals();
      }

      // Subtle camera breathing & depth drift
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointerX * 0.22, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, state.pointerY * 0.16, 0.04);
      camera.lookAt(0, 0, 0);

      particles.rotation.y = t * 0.025 + state.pointerX * 0.06;
      particles.position.y = s * 1.4;

      // Ambient subtle background on scroll and crisp readability on mobile
      const maxOpacity = isWide ? 1 : 0.36;
      const scrolledOpacity = isWide ? 0.36 : 0.2;
      container.style.opacity = `${THREE.MathUtils.lerp(
        maxOpacity,
        scrolledOpacity,
        Math.min(1, s * 1.8)
      ).toFixed(3)}`;

      renderer.render(scene, camera);
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("spatial-drag-start", onDragStart);
      envRT.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      satMatDark.dispose();
      satMatAccent.dispose();
      pGeo.dispose();
      pMat.dispose();
      sprite?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-300"
      style={{
        background:
          "radial-gradient(65% 55% at 74% 38%, rgba(20, 212, 159, 0.08), transparent 68%), radial-gradient(50% 45% at 24% 80%, rgba(148, 163, 184, 0.07), transparent 68%)",
      }}
    />
  );
}

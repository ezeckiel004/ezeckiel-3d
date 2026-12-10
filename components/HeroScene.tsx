"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import type { Theme } from "@/lib/theme";

const ACCENT_A = "#6ee7f9";
const ACCENT_B = "#a78bfa";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/** A slowly turning distorted core that leans toward the pointer. */
function Core({ reduced, theme }: { reduced: boolean; theme: Theme }) {
  const light = theme === "light";
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const width = useThree((s) => s.size.width);
  const narrow = width < 760;
  const coreColor = light ? "#f2fafd" : "#12333c";
  const emissive = light ? "#0e7490" : ACCENT_A;
  const wireColor = light ? "#6d28d9" : ACCENT_B;
  const wireOpacity = light ? (narrow ? 0.24 : 0.32) : narrow ? 0.16 : 0.22;

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      target.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    if (reduced) {
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0, 0.1);
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, 0, 0.1);
      return;
    }
    const t = state.clock.elapsedTime;
    const tx = 0.24 * Math.sin(t * 0.28) + target.current.y * 0.28;
    const ty = 0.3 * Math.cos(t * 0.22) + target.current.x * 0.42;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 2.4, delta);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ty, 2.4, delta);
  });

  return (
    <group
      ref={group}
      position={narrow ? [0.55, 1.1, -2.6] : [1.95, -0.1, -0.7]}
      scale={narrow ? 0.8 : 0.86}
    >
      <Float
        speed={reduced ? 0 : 1.1}
        rotationIntensity={reduced ? 0 : 0.35}
        floatIntensity={reduced ? 0 : 0.55}
      >
        <Icosahedron args={[1.32, 1]}>
          <MeshDistortMaterial
            color={coreColor}
            emissive={emissive}
            emissiveIntensity={light ? 0.16 : 0.1}
            roughness={light ? 0.3 : 0.16}
            metalness={light ? 0.35 : 0.6}
            distort={reduced ? 0 : 0.32}
            speed={reduced ? 0 : 1.6}
          />
        </Icosahedron>

        <Icosahedron args={[1.9, 0]} scale={1}>
          <meshBasicMaterial
            color={wireColor}
            wireframe
            transparent
            opacity={wireOpacity}
          />
        </Icosahedron>
      </Float>
    </group>
  );
}

/** Light dust field: 420 points in a shell, no textures. */
function Dust({ reduced, theme }: { reduced: boolean; theme: Theme }) {
  const light = theme === "light";
  const points = useRef<THREE.Points>(null);
  const geometry = useRef<THREE.BufferGeometry>(null);

  useEffect(() => {
    const geo = geometry.current;
    if (!geo) return;
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 2.7 + Math.random() * 3.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.62;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.attributes.position.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    if (!points.current || reduced) return;
    points.current.rotation.y += delta * 0.035;
    points.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
  });

  return (
    <points ref={points}>
      <bufferGeometry ref={geometry} />
      <pointsMaterial
        size={light ? 0.019 : 0.026}
        color={light ? "#0e7490" : ACCENT_A}
        transparent
        opacity={light ? 0.28 : 0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/** Turn the canvas down on slow devices / when the tab is hidden. */
function FrameGuard() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const onVisibility = () => {
      if (!document.hidden) invalidate();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [invalidate]);
  return null;
}

export default function HeroScene({ theme = "dark" }: { theme?: Theme }) {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Delay the canvas so text paints first on small phones.
    const id = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="hero-canvas" aria-hidden="true">
      {ready ? (
        <Canvas
          dpr={[1, 1.7]}
          camera={{ position: [0, 0, 5.6], fov: 42 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          frameloop={reduced ? "demand" : "always"}
        >
          <ambientLight intensity={theme === "light" ? 0.6 : 0.25} />
          <directionalLight
            position={[4, 5, 6]}
            intensity={theme === "light" ? 2.4 : 2.2}
          />
          <pointLight position={[-5, -2, 2]} color={ACCENT_A} intensity={14} />
          <pointLight position={[3, -4, -4]} color={ACCENT_B} intensity={16} />
          <Core reduced={reduced} theme={theme} />
          <Dust reduced={reduced} theme={theme} />
          <FrameGuard />
        </Canvas>
      ) : null}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import type { Group, PerspectiveCamera } from "three";

/**
 * Procedural barbell built from primitives. No external models or textures,
 * so it loads instantly and needs no licensing.
 *
 * `progress` is a 0..1 value supplied by the page's scroll timeline; the bar
 * turns and tilts as the reader moves through the story.
 */

type PlateSpec = { r: number; w: number; color: string };

// Competition-style plate stack from the collar outward: 25, 20, 15, 10, 5 kg.
const PLATES: PlateSpec[] = [
  { r: 0.9, w: 0.11, color: "#2c2c2b" },
  { r: 0.9, w: 0.09, color: "#343432" },
  { r: 0.78, w: 0.075, color: "#3c3b39" },
  { r: 0.62, w: 0.06, color: "#464542" },
  { r: 0.42, w: 0.05, color: "#e9e7e1" },
];

// Center offset of each plate from the bar's middle, and where the collar sits.
const PLATE_OFFSETS = PLATES.reduce<number[]>((acc, p, i) => {
  const start = i === 0 ? 1.08 : acc[i - 1] + PLATES[i - 1].w / 2 + 0.012;
  acc.push(start + p.w / 2);
  return acc;
}, []);
const COLLAR_OFFSET = PLATE_OFFSETS[PLATE_OFFSETS.length - 1] + PLATES[PLATES.length - 1].w / 2 + 0.012 + 0.05;

function PlateStack({ side }: { side: 1 | -1 }) {
  return (
    <group>
      {PLATES.map((p, i) => {
        const cx = PLATE_OFFSETS[i] * side;
        return (
          <group key={i} position={[cx, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <cylinderGeometry args={[p.r, p.r, p.w, 72, 1]} />
              <meshStandardMaterial color={p.color} roughness={0.45} metalness={0.35} />
            </mesh>
            {/* Raised rim and hub give each plate a readable silhouette. */}
            <mesh>
              <torusGeometry args={[p.r - 0.035, 0.022, 12, 72]} />
              <meshStandardMaterial color={p.color} roughness={0.4} metalness={0.2} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.11, 0.11, p.w + 0.01, 32]} />
              <meshStandardMaterial color="#b9b7b0" roughness={0.25} metalness={0.9} />
            </mesh>
          </group>
        );
      })}
      {/* Collar */}
      <mesh position={[COLLAR_OFFSET * side, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.1, 32]} />
        <meshStandardMaterial color="#8d8b85" roughness={0.3} metalness={0.85} />
      </mesh>
    </group>
  );
}

function Barbell({ progress, animate }: { progress: React.RefObject<number>; animate: boolean }) {
  const group = useRef<Group>(null);
  const idle = useRef(0);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    if (animate) idle.current += delta * 0.18;
    const p = progress.current ?? 0;
    const targetY = -0.55 + idle.current + p * Math.PI * 1.1;
    const targetX = 0.18 + p * 0.35;
    // Ease toward the scroll target so fast scrolling never snaps.
    g.rotation.y += (targetY - g.rotation.y) * Math.min(1, delta * 4);
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, delta * 4);
  });

  return (
    <group ref={group} rotation={[0.18, -0.55, 0]}>
      {/* Shaft with knurled center section */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 2.1, 32]} />
        <meshStandardMaterial color="#c8c6bf" roughness={0.35} metalness={0.95} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.048, 0.048, 0.6, 32]} />
        <meshStandardMaterial color="#9c9a94" roughness={0.75} metalness={0.8} />
      </mesh>
      {/* Sleeves */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[1.42 * s, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 0.75, 32]} />
          <meshStandardMaterial color="#d8d6cf" roughness={0.2} metalness={1} />
        </mesh>
      ))}
      <PlateStack side={1} />
      <PlateStack side={-1} />
    </group>
  );
}

// Half the bar's length (sleeve tip) plus breathing room, in world units.
const HALF_SPAN = 2.05;
const FOV = 34;

/** Pull the camera back on narrow canvases so the whole bar always fits. */
function FitCamera() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const aspect = useThree((s) => s.size.width / s.size.height);
  useEffect(() => {
    const tanHalf = Math.tan(((FOV / 2) * Math.PI) / 180);
    const z = Math.max(4.6, HALF_SPAN / (tanHalf * aspect));
    camera.position.set(0, 0.35 * (z / 4.6), z);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, aspect]);
  return null;
}

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

export default function BarbellScene({ progress }: { progress: React.RefObject<number> }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  return (
    <div ref={ref} className="h-full w-full" aria-hidden>
      <Canvas
        shadows
        dpr={[1, 1.75]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0.35, 4.6], fov: FOV }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <FitCamera />
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 2]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-4, 1, -2]} intensity={0.6} />
        <Barbell progress={progress} animate={!reducedMotion} />
        <ContactShadows position={[0, -1.05, 0]} opacity={0.55} scale={7} blur={2.6} far={2} />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={3.2} position={[0, 3, 2]} scale={[6, 1.2, 1]} />
          <Lightformer form="rect" intensity={1.8} position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
          <Lightformer form="rect" intensity={0.8} position={[4, 0, -1]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}

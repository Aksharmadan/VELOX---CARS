"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type PaintFinish = "metallic" | "matte" | "gloss";

export interface FallbackCarProps {
  paintColor: string;
  paintFinish?: PaintFinish;
  world: "supercar" | "apex";
  exploded?: boolean;
}

function usePaint(color: string, finish: PaintFinish) {
  return useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      metalness: finish === "metallic" ? 0.9 : finish === "gloss" ? 0.2 : 0.0,
      roughness: finish === "matte" ? 0.85 : 0.12,
      clearcoat: finish === "matte" ? 0.0 : 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.8,
    });
    return m;
  }, [color, finish]);
}

const glassMat = () =>
  new THREE.MeshPhysicalMaterial({ color: "#88ccff", metalness: 0, roughness: 0.05, transmission: 0.92, thickness: 0.4, transparent: true, opacity: 0.35 });
const tireMat = () => new THREE.MeshStandardMaterial({ color: "#101012", metalness: 0.1, roughness: 0.9 });
const rimMat = () => new THREE.MeshStandardMaterial({ color: "#cfcfd6", metalness: 0.95, roughness: 0.18 });
const carbonMat = () => new THREE.MeshStandardMaterial({ color: "#0c0c10", metalness: 0.6, roughness: 0.45 });

function Wheel({ x, z, r = 0.4 }: { x: number; z: number; r?: number }) {
  const tire = useMemo(tireMat, []);
  const rim = useMemo(rimMat, []);
  return (
    <group position={[x, -0.1, z]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[r, r, 0.28, 32]} />
        <primitive object={tire} attach="material" />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, z > 0 ? 0.15 : -0.15]}>
        <cylinderGeometry args={[r * 0.62, r * 0.62, 0.04, 24]} />
        <primitive object={rim} attach="material" />
      </mesh>
    </group>
  );
}

/** Animated explode helper: lerps a group toward base+offset. */
function useExplode(ref: React.RefObject<THREE.Group | null>, base: [number, number, number], offset: [number, number, number], exploded?: boolean) {
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    g.position.x = THREE.MathUtils.lerp(g.position.x, base[0] + (exploded ? offset[0] : 0), 0.1);
    g.position.y = THREE.MathUtils.lerp(g.position.y, base[1] + (exploded ? offset[1] : 0), 0.1);
    g.position.z = THREE.MathUtils.lerp(g.position.z, base[2] + (exploded ? offset[2] : 0), 0.1);
  });
}

export function FallbackSupercar({ paintColor, paintFinish = "metallic", exploded }: FallbackCarProps) {
  const paint = usePaint(paintColor, paintFinish);
  const glass = useMemo(glassMat, []);
  const carbon = useMemo(carbonMat, []);
  const hood = useRef<THREE.Group>(null);
  useExplode(hood, [-1.1, 0.36, 0], [0, 1.4, 0], exploded);

  return (
    <group position={[0, 0.2, 0]} scale={1}>
      {/* main body */}
      <mesh material={paint} position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[4.3, 0.4, 1.85]} />
      </mesh>
      {/* lower side skirts */}
      <mesh material={carbon} position={[0, 0.05, 0]}>
        <boxGeometry args={[3.6, 0.18, 1.95]} />
      </mesh>
      {/* cabin */}
      <mesh material={paint} position={[0.25, 0.66, 0]} castShadow>
        <boxGeometry args={[1.9, 0.42, 1.5]} />
      </mesh>
      {/* windscreen + glass */}
      <mesh material={glass} position={[0.8, 0.72, 0]} rotation={[0, 0, -0.42]}>
        <boxGeometry args={[0.8, 0.36, 1.45]} />
      </mesh>
      <mesh material={glass} position={[-0.45, 0.74, 0]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.7, 0.34, 1.42]} />
      </mesh>
      {/* hood (explodes) */}
      <group ref={hood}>
        <mesh material={paint} castShadow>
          <boxGeometry args={[1.4, 0.12, 1.7]} />
        </mesh>
      </group>
      {/* sloped nose */}
      <mesh material={paint} position={[-1.95, 0.18, 0]} rotation={[0, 0, 0.26]} castShadow>
        <boxGeometry args={[0.9, 0.22, 1.7]} />
      </mesh>
      {/* rear deck + diffuser */}
      <mesh material={paint} position={[1.9, 0.3, 0]} castShadow>
        <boxGeometry args={[0.7, 0.3, 1.7]} />
      </mesh>
      <mesh material={carbon} position={[2.15, 0.06, 0]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.4, 0.14, 1.6]} />
      </mesh>
      {/* rear wing */}
      <mesh material={carbon} position={[2.0, 0.72, 0]}>
        <boxGeometry args={[0.5, 0.04, 1.6]} />
      </mesh>
      {/* headlights */}
      {[0.62, -0.62].map((z) => (
        <mesh key={z} position={[-2.32, 0.32, z]}>
          <boxGeometry args={[0.1, 0.1, 0.34]} />
          <meshStandardMaterial color="#eaf4ff" emissive="#cfe6ff" emissiveIntensity={2.2} />
        </mesh>
      ))}
      {/* tail bar */}
      <mesh position={[2.27, 0.34, 0]}>
        <boxGeometry args={[0.05, 0.08, 1.4]} />
        <meshStandardMaterial color="#3a0008" emissive="#ff1030" emissiveIntensity={1.6} />
      </mesh>
      {/* wheels */}
      <Wheel x={-1.4} z={0.95} />
      <Wheel x={-1.4} z={-0.95} />
      <Wheel x={1.5} z={0.95} />
      <Wheel x={1.5} z={-0.95} />
    </group>
  );
}

export function FallbackF1({ paintColor, paintFinish = "gloss", exploded }: FallbackCarProps) {
  const paint = usePaint(paintColor, paintFinish);
  const carbon = useMemo(carbonMat, []);
  const accent = useMemo(() => new THREE.MeshStandardMaterial({ color: "#E8002D", emissive: "#E8002D", emissiveIntensity: 0.3, metalness: 0.4, roughness: 0.4 }), []);
  const frontWing = useRef<THREE.Group>(null);
  const rearWing = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Group>(null);
  useExplode(frontWing, [-2.5, -0.08, 0], [-1, -0.3, 0], exploded);
  useExplode(rearWing, [2.2, 0.55, 0], [1, 0.8, 0], exploded);
  useExplode(halo, [0, 0.5, 0], [0, 1.2, 0], exploded);

  return (
    <group position={[0, 0.15, 0]}>
      {/* floor */}
      <mesh material={carbon} position={[0, -0.12, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.06, 1.3]} />
      </mesh>
      {/* body */}
      <mesh material={paint} position={[0, 0.1, 0]} castShadow>
        <boxGeometry args={[3.4, 0.32, 0.6]} />
      </mesh>
      {/* nose cone */}
      <mesh material={paint} position={[-2.2, 0.04, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <coneGeometry args={[0.16, 1, 16]} />
      </mesh>
      {/* sidepods */}
      {[0.55, -0.55].map((z) => (
        <mesh key={z} material={carbon} position={[0.2, 0.04, z]}>
          <boxGeometry args={[1.5, 0.3, 0.4]} />
        </mesh>
      ))}
      {/* airbox + fin */}
      <mesh material={paint} position={[0.3, 0.42, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.28]} />
      </mesh>
      <mesh material={accent} position={[0.9, 0.4, 0]}>
        <boxGeometry args={[1.1, 0.28, 0.04]} />
      </mesh>
      {/* halo */}
      <group ref={halo}>
        <mesh material={carbon} rotation={[Math.PI / 2, 0, 0]} position={[-0.2, 0.05, 0]}>
          <torusGeometry args={[0.34, 0.04, 8, 24, Math.PI]} />
        </mesh>
      </group>
      {/* front wing */}
      <group ref={frontWing}>
        <mesh material={carbon}>
          <boxGeometry args={[0.5, 0.05, 2]} />
        </mesh>
        <mesh material={accent} position={[0, 0.12, 0.95]}>
          <boxGeometry args={[0.4, 0.16, 0.05]} />
        </mesh>
        <mesh material={accent} position={[0, 0.12, -0.95]}>
          <boxGeometry args={[0.4, 0.16, 0.05]} />
        </mesh>
      </group>
      {/* rear wing */}
      <group ref={rearWing}>
        <mesh material={carbon}>
          <boxGeometry args={[0.06, 0.42, 1.5]} />
        </mesh>
        <mesh material={accent} position={[0, 0.24, 0]} rotation={[0, 0, 0.18]}>
          <boxGeometry args={[0.5, 0.05, 1.55]} />
        </mesh>
      </group>
      {/* open wheels */}
      <Wheel x={-1.5} z={1.0} r={0.46} />
      <Wheel x={-1.5} z={-1.0} r={0.46} />
      <Wheel x={1.55} z={1.0} r={0.48} />
      <Wheel x={1.55} z={-1.0} r={0.48} />
    </group>
  );
}

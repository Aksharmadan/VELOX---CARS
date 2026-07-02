"use client";

import { Suspense, useMemo, useRef, Component, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Lightformer,
  ContactShadows,
  MeshReflectorMaterial,
  Float,
  Html,
  useGLTF,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import CanvasGate from "./CanvasGate";
import { FallbackSupercar, FallbackF1, type PaintFinish } from "./FallbackCar";

/**
 * Loads real GLB models from /public/models when present, and automatically
 * uses the physically-based primitive fallback when a file is missing (so the
 * site never breaks). Drop supercar.glb / f1car.glb into /public/models and the
 * real models render with NO code change.
 */

export interface MasterCarViewerProps {
  modelPath: string;
  paintColor: string;
  paintFinish?: PaintFinish;
  world: "supercar" | "apex";
  enableOrbit?: boolean;
  enableFloat?: boolean;
  cameraPosition?: [number, number, number];
  showFloor?: boolean;
  exploded?: boolean;
  zoom?: boolean;
  lite?: boolean;
  children?: ReactNode;
}

/* ---- real GLB car: clone per-instance + apply car materials ---- */
function GLBCar({ modelPath, paintColor, paintFinish, world }: { modelPath: string; paintColor: string; paintFinish: PaintFinish; world: "supercar" | "apex" }) {
  const { scene } = useGLTF(modelPath);
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useMemo(() => {
    const paint = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(paintColor),
      metalness: paintFinish === "metallic" ? 0.9 : paintFinish === "gloss" ? 0.2 : 0.0,
      roughness: paintFinish === "matte" ? 0.85 : 0.12,
      clearcoat: paintFinish === "matte" ? 0 : 1,
      clearcoatRoughness: 0.06,
      envMapIntensity: 2,
    });
    const glass = new THREE.MeshPhysicalMaterial({ color: "#88ccff", metalness: 0, roughness: 0.03, transmission: 0.92, thickness: 0.3, transparent: true, opacity: 0.25 });
    const chrome = new THREE.MeshStandardMaterial({ color: "#cccccc", metalness: 1, roughness: 0.05, envMapIntensity: 3 });
    const tire = new THREE.MeshStandardMaterial({ color: "#111111", metalness: 0, roughness: 0.95 });
    const accentHex = world === "apex" ? "#E8002D" : "#C9A84C";
    const caliper = new THREE.MeshStandardMaterial({ color: accentHex, metalness: 0.7, roughness: 0.2 });
    const accent = new THREE.MeshPhysicalMaterial({ color: accentHex, metalness: 0.7, roughness: 0.2, clearcoat: 0.5 });
    const headlight = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: new THREE.Color("#ffffaa"), emissiveIntensity: 3 });

    cloned.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const n = child.name.toLowerCase();
        // body-ish meshes get the recolourable paint (drives live configurator)
        if (n.match(/body|hood|cabin|rear|nose|chassis|sidepod|skirt|airbox|fin|cockpit|paint/)) child.material = paint;
        else if (n.match(/glass|window|wind/)) child.material = glass;
        else if (n.match(/headlight|drl|taillight/)) child.material = headlight;
        else if (n.match(/rim|spoke|disc/)) child.material = chrome;
        else if (n.match(/tire|tyre|rubber|tread/)) child.material = tire;
        else if (n.match(/caliper/)) child.material = caliper;
        else if (n.match(/accent|wing|diffuser|halo|drs|flap|endplate/)) child.material = accent;
        else if (n.match(/chrome|trim|exhaust|grill|mirror/)) child.material = chrome;
        // else: keep the GLB's authored material (safe default for unnamed meshes)
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [cloned, paintColor, paintFinish, world]);

  return <primitive object={cloned} />;
}

/* ---- error boundary: missing GLB -> primitive fallback ---- */
class GLBBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function AutoRotate({ children, speed = 0.3 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * speed;
  });
  return <group ref={ref}>{children}</group>;
}

function StudioLighting({ world }: { world: "supercar" | "apex" }) {
  const accent = world === "supercar" ? "#C9A84C" : "#E8002D";
  return (
    <>
      <directionalLight position={[-5, 8, 3]} intensity={2.6} castShadow shadow-mapSize={[2048, 2048]} color="#ffffff" />
      <directionalLight position={[5, 3, -2]} intensity={0.8} color="#e8f0ff" />
      <directionalLight position={[0, 2, -8]} intensity={1.6} color={accent} />
      <pointLight position={[0, -0.5, 0]} intensity={0.4} color={accent} />
      <ambientLight intensity={0.25} />
    </>
  );
}

function ReflectiveFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
      <planeGeometry args={[30, 30]} />
      <MeshReflectorMaterial blur={[300, 100]} resolution={512} mixBlur={1} mixStrength={36} roughness={0.9} depthScale={1.1} minDepthThreshold={0.4} maxDepthThreshold={1.4} color="#070708" metalness={0.7} />
    </mesh>
  );
}

function Car(props: { modelPath: string; paintColor: string; paintFinish: PaintFinish; world: "supercar" | "apex"; exploded?: boolean }) {
  const isF1 = props.world === "apex" || props.modelPath.includes("f1");
  const fallback = isF1 ? <FallbackF1 {...props} /> : <FallbackSupercar {...props} />;
  return (
    <GLBBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GLBCar modelPath={props.modelPath} paintColor={props.paintColor} paintFinish={props.paintFinish} world={props.world} />
      </Suspense>
    </GLBBoundary>
  );
}

export default function MasterCarViewer({
  modelPath,
  paintColor,
  paintFinish = "metallic",
  world,
  enableOrbit = false,
  enableFloat = true,
  cameraPosition = [4, 1.5, 6],
  showFloor = true,
  exploded,
  zoom = true,
  lite = false,
  children,
}: MasterCarViewerProps) {
  const accent = world === "supercar" ? "#C9A84C" : "#E8002D";
  const car = <Car modelPath={modelPath} paintColor={paintColor} paintFinish={paintFinish} world={world} exploded={exploded} />;

  return (
    <CanvasGate accent={accent} className="h-full w-full">
      <Canvas camera={{ position: cameraPosition, fov: 45 }} shadows={!lite} dpr={lite ? [1, 1.4] : [1, 1.8]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 0.9, preserveDrawingBuffer: !lite }}>
        <color attach="background" args={["#050506"]} />
        {world === "apex" && !lite && <fog attach="fog" args={["#050506", 9, 26]} />}
        <StudioLighting world={world} />

        <Suspense fallback={<Html center><span className="font-data text-xs" style={{ color: accent }}>LOADING…</span></Html>}>
          <Environment resolution={lite ? 128 : 256} frames={1}>
            <Lightformer intensity={lite ? 4 : 3} position={[0, 6, -4]} scale={[12, 6, 1]} color="#ffffff" />
            <Lightformer intensity={lite ? 3 : 2} position={[-6, 2, 3]} scale={[4, 8, 1]} color={accent} />
            <Lightformer intensity={lite ? 2.4 : 1.6} position={[6, 1, 3]} scale={[4, 8, 1]} color="#bcd0ff" />
            <Lightformer intensity={1.2} position={[0, -3, 2]} scale={[10, 4, 1]} color="#404048" />
          </Environment>

          {enableFloat && !enableOrbit ? (
            <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.3}>
              <AutoRotate>{car}</AutoRotate>
            </Float>
          ) : enableOrbit ? (
            car
          ) : (
            <AutoRotate>{car}</AutoRotate>
          )}

          <ContactShadows position={[0, -0.54, 0]} opacity={lite ? 0.5 : 0.7} scale={12} blur={2.6} far={6} color="#000000" />
          {showFloor && !lite && <ReflectiveFloor />}
          {children}
        </Suspense>

        {enableOrbit && <OrbitControls enablePan={false} enableZoom={zoom} minDistance={3} maxDistance={12} minPolarAngle={Math.PI / 6} maxPolarAngle={Math.PI / 2} autoRotate autoRotateSpeed={0.6} />}

        {!lite && (
          <EffectComposer>
            <Bloom intensity={0.45} luminanceThreshold={0.8} luminanceSmoothing={0.9} mipmapBlur />
          </EffectComposer>
        )}
      </Canvas>
    </CanvasGate>
  );
}

// Eagerly fetch + decode both models on first import (client only) so they are
// cached well before the user reaches the vault — removes the load delay.
if (typeof window !== "undefined") {
  useGLTF.preload("/models/supercar.glb");
  useGLTF.preload("/models/supercar_generated.glb");
  useGLTF.preload("/models/f1car.glb");
}

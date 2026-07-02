"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import CanvasGate from "@/components/three/CanvasGate";
import { AMBIENT_LIGHTS } from "@/data/supercars";

interface Hot { id: string; label: string; detail: string; pos: [number, number, number]; }
const HOTS: Hot[] = [
  { id: "wheel", label: "Steering Wheel", detail: "Flat-bottom carbon wheel, integrated paddle shifters, milled aluminium tips.", pos: [0, -0.05, -0.85] },
  { id: "cluster", label: "Instrument Cluster", detail: "Fully digital TFT display with configurable telemetry and head-up projection.", pos: [0, 0.18, -1.0] },
  { id: "gear", label: "Gear Selector", detail: "Exposed open-gate machined selector. Cold-touch aluminium.", pos: [0.35, -0.25, -0.5] },
  { id: "ambient", label: "Ambient Strip", detail: "64-colour ambient lighting. Click to cycle.", pos: [-0.9, 0.1, -0.6] },
  { id: "seat", label: "Sport Seat", detail: "Carbon-shell buckets, hand-stitched leather and Alcantara.", pos: [-0.55, -0.1, 0.35] },
  { id: "roof", label: "Roof Liner", detail: "Alcantara headliner with optional electrochromic glass roof.", pos: [0, 0.7, -0.2] },
];

function Cockpit({ ambient }: { ambient: string }) {
  const wheel = useRef<THREE.Mesh>(null);
  useFrame((s) => { if (wheel.current) wheel.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.5) * 0.15; });
  return (
    <group>
      {/* cabin shell */}
      <mesh><boxGeometry args={[3, 2, 4]} /><meshStandardMaterial color="#0a0a0c" side={THREE.BackSide} roughness={0.9} /></mesh>
      {/* dashboard */}
      <mesh position={[0, 0.05, -1.05]} rotation={[-0.25, 0, 0]}><boxGeometry args={[2.4, 0.5, 0.5]} /><meshStandardMaterial color="#141418" roughness={0.6} metalness={0.4} /></mesh>
      {/* instrument cluster */}
      <mesh position={[0, 0.2, -0.95]} rotation={[-0.25, 0, 0]}><planeGeometry args={[0.8, 0.28]} /><meshStandardMaterial color="#0c1a2a" emissive="#2a6cff" emissiveIntensity={0.6} /></mesh>
      {/* steering wheel */}
      <mesh ref={wheel} position={[0, -0.05, -0.8]} rotation={[Math.PI / 2.4, 0, 0]}><torusGeometry args={[0.24, 0.035, 12, 28]} /><meshStandardMaterial color="#16161a" roughness={0.4} metalness={0.6} /></mesh>
      {/* seats */}
      {[-0.55, 0.55].map((x) => (
        <group key={x} position={[x, -0.25, 0.4]}>
          <mesh><boxGeometry args={[0.5, 0.18, 0.7]} /><meshStandardMaterial color="#1a1a1f" roughness={0.7} /></mesh>
          <mesh position={[0, 0.45, -0.3]} rotation={[0.2, 0, 0]}><boxGeometry args={[0.5, 0.8, 0.15]} /><meshStandardMaterial color="#1a1a1f" roughness={0.7} /></mesh>
        </group>
      ))}
      {/* ambient strips */}
      {[-1.0, 1.0].map((x) => (
        <mesh key={x} position={[x, 0.1, -0.4]}><boxGeometry args={[0.03, 0.03, 1.8]} /><meshStandardMaterial color={ambient} emissive={ambient} emissiveIntensity={2.5} /></mesh>
      ))}
      <pointLight position={[0, 0.4, 0]} intensity={5} color={ambient} distance={5} />
      <ambientLight intensity={0.35} />
    </group>
  );
}

function Hotspot({ spot, onClick }: { spot: Hot; onClick: () => void }) {
  return (
    <Html position={spot.pos} center distanceFactor={4} zIndexRange={[10, 0]}>
      <button onClick={onClick} data-cursor="hover" aria-label={spot.label} className="grid h-5 w-5 place-items-center" style={{ pointerEvents: "auto" }}>
        <span className="absolute h-5 w-5 rounded-full" style={{ background: "var(--supercar-glow)", animation: "heartbeat 1.6s infinite" }} />
        <span className="h-2 w-2 rounded-full ring-2 ring-white/40" style={{ background: "var(--supercar)" }} />
      </button>
    </Html>
  );
}

export default function SCInterior() {
  const [active, setActive] = useState<string | null>(null);
  const [ambIdx, setAmbIdx] = useState(2);
  const amb = AMBIENT_LIGHTS[ambIdx];
  const sel = HOTS.find((h) => h.id === active);

  const handle = (id: string) => {
    if (id === "ambient") setAmbIdx((i) => (i + 1) % AMBIENT_LIGHTS.length);
    setActive(id);
  };

  return (
    <section id="sc-interior" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <CanvasGate accent="#c9a84c" className="h-full w-full">
          <Canvas camera={{ position: [0, 0.1, 0.45], fov: 80 }} dpr={[1, 1.8]}>
            <Suspense fallback={null}>
              <Cockpit ambient={amb.id === "off" ? "#101014" : amb.hex} />
              {HOTS.map((h) => <Hotspot key={h.id} spot={h} onClick={() => handle(h.id)} />)}
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={-0.4} />
          </Canvas>
        </CanvasGate>
      </div>

      <div className="pointer-events-none absolute left-6 top-24 z-10">
        <span className="caption">360° Interior</span>
        <h2 className="h1 mt-2 text-[var(--white)]">STEP INSIDE</h2>
        <p className="body mt-2 max-w-xs">Drag to look around the cockpit. Tap a marker to explore.</p>
      </div>

      {sel && (
        <div className="absolute bottom-10 left-1/2 z-20 w-[88%] max-w-md -translate-x-1/2 glass rounded-2xl p-6">
          <div className="flex items-start justify-between">
            <h3 className="font-heading text-xl text-[var(--white)]">{sel.label}</h3>
            <button onClick={() => setActive(null)} data-cursor="hover" aria-label="Close" className="text-[var(--neutral)]">✕</button>
          </div>
          <p className="body mt-2 text-sm">{sel.detail}</p>
          {sel.id === "ambient" && <p className="font-data mt-3 text-[10px] tracking-[0.15em]" style={{ color: amb.hex }}>NOW: {amb.name.toUpperCase()}</p>}
        </div>
      )}
    </section>
  );
}

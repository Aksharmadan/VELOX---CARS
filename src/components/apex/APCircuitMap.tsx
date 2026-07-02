"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Stars } from "@react-three/drei";
import * as THREE from "three";
import { CIRCUITS, type Circuit } from "@/data/circuits";
import { getAudio } from "@/lib/audio";
import CanvasGate from "@/components/three/CanvasGate";

const R = 2;
function latLonToVec3(lat: number, lon: number, r = R) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

// deterministic pseudo track path from circuit id
function trackPath(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const rand = () => {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    return h / 0x7fffffff;
  };
  const n = 9 + Math.floor(rand() * 4);
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2;
    const rad = 28 + rand() * 30;
    pts.push([100 + Math.cos(ang) * rad, 75 + Math.sin(ang) * rad * 0.8]);
  }
  let d = `M ${pts[0][0]} ${pts[0][1]} `;
  for (let i = 1; i <= n; i++) {
    const p = pts[i % n];
    const prev = pts[i - 1];
    const mx = (prev[0] + p[0]) / 2;
    const my = (prev[1] + p[1]) / 2;
    d += `Q ${prev[0]} ${prev[1]} ${mx} ${my} `;
  }
  d += "Z";
  return d;
}

function Globe({
  revealed,
  onPick,
  onHover,
}: {
  revealed: number;
  onPick: (c: Circuit) => void;
  onHover: (c: Circuit | null) => void;
}) {
  const g = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.04;
  });
  return (
    <group ref={g}>
      {/* ocean sphere */}
      <mesh>
        <sphereGeometry args={[R, 64, 64]} />
        <meshStandardMaterial color="#0a1424" metalness={0.3} roughness={0.8} emissive="#06101f" emissiveIntensity={0.4} />
      </mesh>
      {/* lat/lon grid */}
      <mesh>
        <sphereGeometry args={[R * 1.002, 24, 24]} />
        <meshBasicMaterial color="#1c3a5e" wireframe transparent opacity={0.25} />
      </mesh>
      {/* atmosphere */}
      <mesh>
        <sphereGeometry args={[R * 1.08, 32, 32]} />
        <meshBasicMaterial color="#e8002d" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>

      {CIRCUITS.map((c, i) => {
        const pos = latLonToVec3(c.lat, c.lon, R * 1.02);
        const shown = i < revealed;
        return (
          <group key={c.id} position={pos}>
            <mesh
              visible={shown}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHover(c);
              }}
              onPointerOut={() => onHover(null)}
              onClick={(e) => {
                e.stopPropagation();
                onPick(c);
              }}
            >
              <sphereGeometry args={[0.035, 12, 12]} />
              <meshBasicMaterial color="#e8002d" />
            </mesh>
            {shown && (
              <mesh>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshBasicMaterial color="#e8002d" transparent opacity={0.25} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function APCircuitMap() {
  const [revealed, setRevealed] = useState(0);
  const [hovered, setHovered] = useState<Circuit | null>(null);
  const [selected, setSelected] = useState<Circuit | null>(null);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          let i = 0;
          const id = setInterval(() => {
            i++;
            setRevealed(i);
            if (i >= CIRCUITS.length) clearInterval(id);
          }, 80);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (section.current) obs.observe(section.current);
    return () => obs.disconnect();
  }, []);

  const pick = (c: Circuit) => {
    getAudio().sfx("whoosh");
    setSelected(c);
  };

  const path = useMemo(() => (selected ? trackPath(selected.id) : ""), [selected]);

  return (
    <section id="ap-circuits" ref={section} className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <CanvasGate accent="#e8002d" className="h-full w-full">
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.8]}>
            <color attach="background" args={["#020205"]} />
            <ambientLight intensity={0.6} />
            <pointLight position={[5, 3, 5]} intensity={80} />
            <pointLight position={[-5, -2, -3]} intensity={30} color="#e8002d" />
            <Suspense fallback={null}>
              <Stars radius={50} depth={30} count={3000} factor={4} fade speed={0.5} />
              <Globe revealed={revealed} onPick={pick} onHover={setHovered} />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
          </Canvas>
        </CanvasGate>
      </div>

      <div className="pointer-events-none absolute left-6 top-24 z-10 md:left-12">
        <span className="caption" style={{ color: "var(--apex)" }}>World Circuit Map</span>
        <h2 className="h1 mt-2 text-[var(--white)]">24 RACES. ONE PLANET.</h2>
        <p className="body mt-2 max-w-xs">Drag to spin the globe. Click any circuit to dive in.</p>
      </div>

      {/* hover tooltip */}
      {hovered && !selected && (
        <div className="pointer-events-none absolute bottom-10 left-1/2 z-10 -translate-x-1/2 rounded-full glass px-5 py-2.5 text-center">
          <span className="text-sm text-[var(--white)]">{hovered.flag} {hovered.name}</span>
          <span className="font-data ml-3 text-xs" style={{ color: "var(--apex)" }}>{hovered.lapRecord}</span>
        </div>
      )}

      {/* circuit detail */}
      {selected && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[var(--void)]/92 p-6 backdrop-blur-xl">
          <div className="grid w-full max-w-4xl grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <span className="caption" style={{ color: "var(--apex)" }}>{selected.flag} {selected.country}</span>
              <h3 className="font-display mt-2 text-5xl text-[var(--white)]">{selected.name}</h3>
              <svg viewBox="0 0 200 150" className="mt-6 w-full max-w-xs">
                <path
                  d={path}
                  fill="none"
                  stroke="var(--apex)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="700"
                  strokeDashoffset="700"
                  style={{ animation: "drawpath 2s ease forwards" }}
                />
              </svg>
              <style>{`@keyframes drawpath{to{stroke-dashoffset:0}}`}</style>
            </div>
            <div className="flex flex-col justify-center">
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Length", `${selected.lengthKm} km`],
                  ["Corners", String(selected.corners)],
                  ["DRS Zones", String(selected.drsZones)],
                  ["Lap Record", selected.lapRecord],
                ].map(([k, v]) => (
                  <div key={k} className="glass rounded-xl p-4">
                    <div className="caption">{k}</div>
                    <div className="font-data mt-1 text-lg text-[var(--white)]">{v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 glass rounded-xl p-4">
                <div className="caption">Record Holder</div>
                <div className="text-sm text-[var(--white)]">{selected.recordHolder}</div>
              </div>
              <div className="mt-4 glass rounded-xl p-4">
                <div className="caption">Famous Moment</div>
                <p className="body mt-1 text-sm">{selected.moment}</p>
              </div>
              {/* sectors */}
              <div className="mt-4 flex gap-2">
                {["#a855f7", "#e8c200", "#f0f0f2"].map((c, i) => (
                  <div key={i} className="h-1.5 flex-1 rounded-full" style={{ background: c }} title={`Sector ${i + 1}`} />
                ))}
              </div>
              <button onClick={() => setSelected(null)} data-cursor="hover" className="mt-6 self-start rounded-full border px-6 py-2.5 text-xs tracking-[0.15em]" style={{ borderColor: "var(--apex)", color: "var(--apex)" }}>
                ← BACK TO GLOBE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

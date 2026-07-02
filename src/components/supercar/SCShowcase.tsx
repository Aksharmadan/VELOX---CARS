"use client";

import { useEffect, useState } from "react";
import MasterCarViewer from "@/components/three/MasterCarViewer";
import { playEngineHover } from "@/lib/engineSound";

const CALLOUTS = [
  "Carbon fiber front splitter · active aero",
  "6.5L V12 · 830 BHP · 9,000 rpm",
  "Active rear wing · 355 kph",
  "Full carbon monocoque · 1,380 kg",
];
const LABELS = ["FRONT", "SIDE", "REAR", "PROFILE"];

export default function SCShowcase() {
  const [band, setBand] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setBand((b) => (b + 1) % CALLOUTS.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="sc-showcase" className="relative min-h-screen w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(201,168,76,0.06), var(--void) 70%)" }} />
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[70fr_30fr]">
        <div className="relative h-[55vh] lg:h-screen">
          <MasterCarViewer modelPath="/models/supercar.glb" paintColor="#1a237e" paintFinish="metallic" world="supercar" enableOrbit showFloor enableFloat={false} cameraPosition={[5, 2, 7]} />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-8 py-16">
          <span className="caption">360° Showcase</span>
          <h2 className="h1 mt-2 text-[var(--white)]">EVERY ANGLE</h2>
          <p className="font-data mt-3 text-[11px] tracking-[0.2em] text-[var(--neutral)]">↺ DRAG TO ROTATE · SCROLL TO ZOOM</p>

          <div className="mt-10">
            <div className="caption">Viewing</div>
            <div key={band} className="font-display text-3xl" style={{ color: "var(--supercar)", animation: "float-y 0.5s ease" }}>{LABELS[band]}</div>
            <div className="mt-3 flex items-center gap-3">
              <span className="h-px w-8" style={{ background: "var(--supercar)" }} />
              <span className="font-data text-sm text-[var(--white)]">{CALLOUTS[band]}</span>
            </div>
          </div>

          <div className="mt-8 flex gap-1.5">
            {CALLOUTS.map((_, i) => <span key={i} className="h-1 flex-1 rounded-full transition-all" style={{ background: i === band ? "var(--supercar)" : "rgba(255,255,255,0.12)" }} />)}
          </div>

          <button onMouseEnter={() => playEngineHover("supercar")} data-cursor="hover" className="mt-10 self-start border px-8 py-3 font-heading text-[13px] tracking-[0.2em] transition-all hover:scale-105" style={{ borderColor: "var(--supercar)", color: "var(--supercar)" }}>HEAR THE V12 →</button>
        </div>
      </div>
    </section>
  );
}

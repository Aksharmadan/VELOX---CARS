"use client";

import { useState } from "react";
import MasterCarViewer from "@/components/three/MasterCarViewer";
import { ANATOMY_PARTS } from "@/data/eras";

export default function APAnatomy() {
  const [exploded, setExploded] = useState(false);
  const [sel, setSel] = useState(ANATOMY_PARTS[0].id);
  const part = ANATOMY_PARTS.find((p) => p.id === sel)!;

  return (
    <section id="ap-anatomy" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <MasterCarViewer modelPath="/models/f1car.glb" paintColor="#15151c" paintFinish="gloss" world="apex" exploded={exploded} enableFloat={false} showFloor cameraPosition={[4.5, 2, 6.5]} />
      </div>

      <div className="pointer-events-none absolute left-6 top-24 z-10 md:left-12">
        <span className="caption" style={{ color: "var(--apex)" }}>Car Anatomy</span>
        <h2 className="h1 mt-2 text-[var(--white)]">EVERY PART</h2>
        <p className="body mt-2 max-w-xs">Blow it apart, then inspect each component.</p>
      </div>

      <button
        onClick={() => setExploded((e) => !e)}
        data-cursor="hover"
        className="absolute right-6 top-24 z-10 rounded-full border px-5 py-2.5 text-xs tracking-[0.15em] transition-all"
        style={{ borderColor: "var(--apex)", color: exploded ? "#050506" : "var(--apex)", background: exploded ? "var(--apex)" : "transparent" }}
      >
        {exploded ? "● REASSEMBLE" : "💥 EXPLODE ALL"}
      </button>

      {/* parts rail */}
      <div className="absolute bottom-6 left-1/2 z-10 flex max-w-[92vw] -translate-x-1/2 gap-2 overflow-x-auto hide-scrollbar">
        {ANATOMY_PARTS.map((p) => (
          <button key={p.id} onClick={() => setSel(p.id)} data-cursor="hover" className="whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] transition-all" style={{ border: `1px solid ${sel === p.id ? "var(--apex)" : "var(--border)"}`, color: sel === p.id ? "var(--white)" : "var(--neutral)", background: sel === p.id ? "rgba(232,0,45,0.12)" : "rgba(5,5,6,0.6)" }}>
            {p.name}
          </button>
        ))}
      </div>

      {/* info panel */}
      <div className="absolute right-6 top-1/2 z-10 hidden w-80 max-w-[80vw] -translate-y-1/2 glass rounded-2xl p-6 md:block">
        <span className="caption" style={{ color: "var(--apex)" }}>Component</span>
        <h3 className="font-display mt-2 text-3xl text-[var(--white)]">{part.name}</h3>
        <div className="my-4 h-px w-full" style={{ background: "var(--apex)" }} />
        <p className="body text-sm">{part.detail}</p>
      </div>
    </section>
  );
}

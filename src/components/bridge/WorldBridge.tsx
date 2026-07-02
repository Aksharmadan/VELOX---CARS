"use client";

import { useWorld } from "@/context/WorldContext";

export default function WorldBridge() {
  const { world, switchWorld, transitioning } = useWorld();
  const toApex = world === "supercar";
  const target = toApex ? "apex" : "supercar";
  const targetColor = toApex ? "var(--apex)" : "var(--supercar)";

  return (
    <section
      id="bridge"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
    >
      {/* split visual */}
      <div className="pointer-events-none absolute inset-0 flex">
        <div
          className="h-full w-1/2"
          style={{ background: "radial-gradient(circle at 70% 50%, rgba(201,168,76,0.10), transparent 60%)" }}
        />
        <div
          className="h-full w-1/2"
          style={{ background: "radial-gradient(circle at 30% 50%, rgba(232,0,45,0.12), transparent 60%)" }}
        />
      </div>
      {/* dividing line */}
      <div
        className="absolute left-1/2 top-0 h-full w-px"
        style={{ background: targetColor, boxShadow: `0 0 30px ${targetColor}`, animation: "heartbeat 2s ease-in-out infinite" }}
      />

      <div className="relative z-10">
        <p className="font-display text-[clamp(2rem,6vw,5rem)] leading-none tracking-[0.04em] text-[var(--white)]">
          {toApex ? "BUILT FOR THE ROAD." : "BUILT FOR THE RACE."}
        </p>
        <p
          className="font-display text-[clamp(2rem,6vw,5rem)] leading-none tracking-[0.04em]"
          style={{ color: targetColor }}
        >
          {toApex ? "BUILT FOR THE RACE." : "BUILT FOR THE ROAD."}
        </p>

        <button
          onClick={() => switchWorld(target)}
          disabled={transitioning}
          data-cursor="hover"
          className="group relative mt-12 overflow-hidden rounded-full border px-12 py-5 font-display text-2xl tracking-[0.2em] transition-all hover:scale-105 disabled:opacity-50"
          style={{ borderColor: targetColor, color: targetColor, boxShadow: `0 0 40px ${targetColor}40`, animation: "heartbeat 2.4s ease-in-out infinite" }}
        >
          {toApex ? "ENTER THE APEX →" : "← RETURN TO THE ROAD"}
        </button>

        <p className="caption mt-8">Two worlds. One obsession.</p>
      </div>
    </section>
  );
}

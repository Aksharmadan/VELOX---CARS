"use client";

import { useState } from "react";
import { SUPERCARS, type Supercar } from "@/data/supercars";
import { CAR_PHOTOS } from "@/lib/images";

const METRICS: { key: keyof Supercar; label: string; lowerBetter?: boolean; win: string }[] = [
  { key: "topSpeed", label: "Top Speed", win: "FASTER" },
  { key: "power", label: "Power", win: "MORE POWER" },
  { key: "zeroTo100", label: "0–100", lowerBetter: true, win: "QUICKER" },
  { key: "torque", label: "Torque", win: "MORE TORQUE" },
  { key: "weight", label: "Weight", lowerBetter: true, win: "LIGHTER" },
  { key: "priceCr", label: "Price", lowerBetter: true, win: "VALUE" },
];

export default function SCComparison() {
  const [left, setLeft] = useState<Supercar>(SUPERCARS[0]);
  const [right, setRight] = useState<Supercar>(SUPERCARS[3]);

  let lw = 0;
  let rw = 0;
  METRICS.forEach((m) => {
    const lv = left[m.key] as number;
    const rv = right[m.key] as number;
    (m.lowerBetter ? lv < rv : lv > rv) ? lw++ : rw++;
  });
  const overall = lw === rw ? "DEAD HEAT" : lw > rw ? left.name : right.name;

  const Ribbon = ({ cur, set }: { cur: Supercar; set: (c: Supercar) => void }) => (
    <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
      {SUPERCARS.slice(0, 4).map((c) => (
        <button
          key={c.id}
          onClick={() => set(c)}
          data-cursor="hover"
          className="whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] transition-all"
          style={{
            border: `1px solid ${cur.id === c.id ? "var(--supercar)" : "var(--border)"}`,
            color: cur.id === c.id ? "var(--white)" : "var(--neutral)",
            background: cur.id === c.id ? "rgba(201,168,76,0.1)" : "transparent",
          }}
        >
          {c.name.replace("VELOX ", "")}
        </button>
      ))}
    </div>
  );

  const CarImg = ({ car, side }: { car: Supercar; side: "l" | "r" }) => (
    <div className="relative h-[34vh] overflow-hidden md:h-[42vh]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={CAR_PHOTOS[car.id]} alt={car.name} className="h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,6,0.9), transparent 55%)" }} />
      <div className={`absolute bottom-4 ${side === "l" ? "left-4" : "right-4 text-right"}`}>
        <div className="font-display text-2xl text-[var(--white)]">{car.name}</div>
        <div className="font-data text-[10px] tracking-[0.15em] text-[var(--neutral)]">{car.engine}</div>
      </div>
    </div>
  );

  return (
    <section id="sc-comparison" className="relative min-h-screen w-full px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <span className="caption">Comparison</span>
        <h2 className="h1 mt-2 text-[var(--white)]">HEAD TO HEAD</h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Ribbon cur={left} set={setLeft} />
          <Ribbon cur={right} set={setRight} />
        </div>

        <div className="relative mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--border)]">
          <CarImg car={left} side="l" />
          <div className="relative">
            <div className="absolute left-0 top-0 z-10 h-full w-0.5" style={{ background: "linear-gradient(to bottom, var(--supercar), var(--apex))", animation: "heartbeat 2s infinite" }} />
            <CarImg car={right} side="r" />
          </div>
        </div>

        <div className="mt-10 space-y-5">
          {METRICS.map((m) => {
            const lv = left[m.key] as number;
            const rv = right[m.key] as number;
            const max = Math.max(lv, rv);
            const leftWins = m.lowerBetter ? lv < rv : lv > rv;
            return (
              <div key={m.key} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="flex items-center justify-end gap-2">
                  <span className="font-data text-xs text-[var(--white)]">{lv.toLocaleString("en-IN")}</span>
                  <div className="h-2.5 w-full max-w-[38vw] overflow-hidden rounded-full bg-white/5">
                    <div className="ml-auto h-full rounded-full transition-all duration-700" style={{ width: `${(lv / max) * 100}%`, background: leftWins ? "var(--supercar)" : "rgba(255,255,255,0.25)", boxShadow: leftWins ? "0 0 12px var(--supercar-glow)" : "none" }} />
                  </div>
                </div>
                <span className="caption w-24 text-center">{m.label}</span>
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-full max-w-[38vw] overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(rv / max) * 100}%`, background: !leftWins ? "var(--apex)" : "rgba(255,255,255,0.25)", boxShadow: !leftWins ? "0 0 12px var(--apex-glow)" : "none" }} />
                  </div>
                  <span className="font-data text-xs text-[var(--white)]">{rv.toLocaleString("en-IN")}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <span className="caption">Performance Edge</span>
          <div className="font-display mt-1 text-3xl" style={{ color: "var(--supercar)" }}>{overall}</div>
        </div>
      </div>
    </section>
  );
}

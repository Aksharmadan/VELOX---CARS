"use client";

import { useEffect, useRef, useState } from "react";
import { useWorld } from "@/context/WorldContext";

export default function SpeedMeter() {
  const { entered } = useWorld();
  const [speed, setSpeed] = useState(0);
  const target = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    if (!entered) return;
    last.current = window.scrollY;
    let raf = 0;
    let cur = 0;
    const onScroll = () => {
      const d = Math.abs(window.scrollY - last.current);
      last.current = window.scrollY;
      target.current = Math.min(347, d * 3);
    };
    const loop = () => {
      target.current *= 0.92; // decay when not scrolling
      cur += (target.current - cur) * 0.1;
      setSpeed(cur);
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [entered]);

  if (!entered) return null;
  return (
    <div className="pointer-events-none fixed bottom-20 right-6 z-[100] hidden flex-col items-center gap-2 md:flex">
      <span className="font-data text-sm leading-none" style={{ color: "var(--accent)" }}>{Math.round(speed)}</span>
      <span className="font-heading text-[8px] tracking-[0.2em] text-[var(--neutral)]">KM/H</span>
      <div className="relative mt-1 h-[120px] w-2 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
        <div className="absolute bottom-0 left-0 w-full rounded-full" style={{ height: `${(speed / 347) * 100}%`, background: "var(--accent)", boxShadow: "0 0 10px var(--accent-glow)" }} />
      </div>
    </div>
  );
}

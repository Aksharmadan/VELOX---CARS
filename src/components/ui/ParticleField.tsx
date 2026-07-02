"use client";

import { useMemo } from "react";

/** Cheap CSS-only drifting particle field (no canvas, no WebGL). */
export default function ParticleField({ count = 70, color = "rgba(255,255,255,0.5)" }: { count?: number; color?: string }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: -Math.random() * 15,
        dur: Math.random() * 8 + 9,
        opacity: Math.random() * 0.5 + 0.1,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            bottom: -10,
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            borderRadius: "50%",
            background: color,
            opacity: d.opacity,
            animation: `drift ${d.dur}s linear ${d.delay}s infinite`,
          }}
        />
      ))}
      <style>{`@keyframes drift{to{transform:translateY(-105vh);opacity:0}}`}</style>
    </div>
  );
}

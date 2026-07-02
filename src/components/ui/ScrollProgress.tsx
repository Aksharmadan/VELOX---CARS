"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ScrollProgress() {
  const p = useScrollProgress();
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        zIndex: 200,
        background: "rgba(255,255,255,0.06)",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${p * 100}%`,
          background: "var(--accent)",
          boxShadow: "0 0 12px var(--accent-glow)",
          transition: "background 1.2s",
        }}
      />
    </div>
  );
}

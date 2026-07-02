"use client";

import { useEffect, useState } from "react";

export default function LightsOutSequence() {
  const [lit, setLit] = useState(0); // how many lights are on
  const [out, setOut] = useState(false); // lights-out happened
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    [800, 1200, 1600, 2000, 2400].forEach((t, i) => {
      timers.push(setTimeout(() => setLit(i + 1), t));
    });
    timers.push(
      setTimeout(() => {
        setOut(true);
        setFlash(true);
        window.dispatchEvent(new Event("velox-launch"));
        timers.push(setTimeout(() => setFlash(false), 320));
      }, 3200)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <div className="pointer-events-none absolute left-1/2 top-[15%] z-[6] flex -translate-x-1/2 gap-3">
        {[0, 1, 2, 3, 4].map((i) => {
          const on = !out && i < lit;
          return (
            <span
              key={i}
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                border: "2px solid #333",
                background: on ? "#E8002D" : out ? "#0a0a0a" : "#111",
                boxShadow: on ? "0 0 20px 8px rgba(232,0,45,0.8)" : "none",
                transition: "background 0.2s, box-shadow 0.2s",
                animation: out ? "lightspulse 3s ease-in-out infinite" : "none",
              }}
            />
          );
        })}
      </div>
      {flash && (
        <div className="pointer-events-none absolute inset-0 z-[8]" style={{ background: "#fff", animation: "flashout 0.32s ease-out forwards" }} />
      )}
      <style>{`@keyframes lightspulse{0%,100%{opacity:0.15}50%{opacity:0.4}}@keyframes flashout{0%{opacity:0}40%{opacity:0.9}100%{opacity:0}}`}</style>
    </>
  );
}

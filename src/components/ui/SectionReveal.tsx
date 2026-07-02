"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Cinematic reveal wrapper: an accent line sweeps the top, content rises +
 * fades in, and a section index counts in. Uses a transform only during the
 * one-shot reveal, then clears it (so it never interferes with sticky/pinned
 * children once revealed). Pinned sections (gallery/era) are NOT wrapped.
 */
export default function SectionReveal({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* top sweep line */}
      <span
        className="pointer-events-none absolute left-0 top-0 z-[40] h-px"
        style={{ width: shown ? "100%" : "0%", background: "var(--accent)", boxShadow: "0 0 10px var(--accent-glow)", transition: "width 0.5s ease-out 0.1s", opacity: 0.5 }}
      />
      {/* section index */}
      <span className="pointer-events-none absolute left-4 top-4 z-[40] font-data text-[10px] tracking-[0.2em]" style={{ color: "var(--accent)", opacity: shown ? 0.6 : 0, transition: "opacity 0.6s 0.3s" }}>
        {String(index).padStart(2, "0")}
      </span>
      <div
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
        }}
        onTransitionEnd={(e) => {
          // clear transform after reveal so position:sticky descendants work
          if (e.propertyName === "transform" && shown) {
            (e.currentTarget as HTMLDivElement).style.transform = "none";
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // trailing ring lags behind the dot
  const ringX = useSpring(x, { stiffness: 200, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 200, damping: 26, mass: 0.6 });

  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || window.innerWidth < 1024) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      const interactive = !!t.closest(
        'a,button,[role="button"],input,select,textarea,label,[data-cursor="hover"]'
      );
      setHover(interactive);
    };
    const downH = () => setDown(true);
    const upH = () => setDown(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", downH);
    window.addEventListener("mouseup", upH);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", downH);
      window.removeEventListener("mouseup", upH);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = hover ? 64 : down ? 26 : 40;

  return (
    <div
      aria-hidden
      style={{ position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none" }}
    >
      {/* dot */}
      <motion.div
        style={{
          x,
          y,
          position: "fixed",
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          marginLeft: -6,
          marginTop: -6,
          borderRadius: "50%",
          background: "var(--accent)",
          mixBlendMode: "difference",
        }}
      />
      {/* trailing ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          position: "fixed",
          top: 0,
          left: 0,
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          borderRadius: "50%",
          border: "1.5px solid var(--accent)",
          background: hover
            ? "rgba(var(--accent-r),var(--accent-g),var(--accent-b),0.1)"
            : "transparent",
          boxShadow: "0 0 24px var(--accent-glow)",
          transition: "width 0.25s ease, height 0.25s ease, background 0.25s ease",
        }}
      />
    </div>
  );
}

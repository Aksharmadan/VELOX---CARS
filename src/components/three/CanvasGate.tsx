"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mounts an expensive WebGL <Canvas> only while it is near the viewport, and
 * unmounts it (freeing the GL context) when scrolled far away. This keeps just
 * one or two live canvases at a time instead of a dozen — which is the
 * difference between a buttery scroll and a frozen cursor.
 */
export default function CanvasGate({
  children,
  className = "",
  accent = "var(--accent)",
  rootMargin = "300px",
}: {
  children: ReactNode;
  className?: string;
  accent?: string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => setShow(e.isIntersecting),
      { rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={`relative ${className}`} style={{ width: "100%", height: "100%" }}>
      {show ? (
        children
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 55%, rgba(var(--accent-r),var(--accent-g),var(--accent-b),0.06), var(--void) 70%)`,
          }}
        >
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span
              className="block h-10 w-10 rounded-full border-2 border-transparent"
              style={{ borderTopColor: accent, animation: "spin 1s linear infinite" }}
            />
          </div>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      )}
    </div>
  );
}

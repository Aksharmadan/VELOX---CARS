"use client";

import { useEffect, useState } from "react";
import { getLenis } from "@/lib/lenis";

/** Returns overall page scroll progress, 0–1. */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const lenis = getLenis();
    const handler = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    if (lenis) {
      lenis.on("scroll", handler);
    }
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => {
      lenis?.off("scroll", handler);
      window.removeEventListener("scroll", handler);
    };
  }, []);

  return progress;
}

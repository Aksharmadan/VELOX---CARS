"use client";

import { useEffect } from "react";
import { WorldProvider } from "@/context/WorldContext";
import { registerGsap } from "@/lib/gsap";
import { initLenis, destroyLenis } from "@/lib/lenis";
import CustomCursor from "@/components/ui/CustomCursor";
import FloatingScrollCar from "@/components/canvas/FloatingScrollCar";
import SpeedMeter from "@/components/ui/SpeedMeter";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerGsap();
    initLenis();

    const mark = () => document.body.setAttribute("data-user-interacted", "1");
    window.addEventListener("pointerdown", mark, { once: true });
    window.addEventListener("keydown", mark, { once: true });
    window.addEventListener("wheel", mark, { once: true, passive: true });

    return () => {
      destroyLenis();
      window.removeEventListener("pointerdown", mark);
      window.removeEventListener("keydown", mark);
      window.removeEventListener("wheel", mark);
    };
  }, []);

  return (
    <WorldProvider>
      <CustomCursor />
      <FloatingScrollCar />
      <SpeedMeter />
      {children}
    </WorldProvider>
  );
}

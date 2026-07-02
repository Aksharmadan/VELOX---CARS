"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ERAS } from "@/data/eras";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import EraCarSVG from "./EraCarSVG";

export default function APEraTimeline() {
  const container = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const st = ScrollTrigger.create({
      trigger: container.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.4,
      onUpdate: (self) => {
        const seg = ERAS.length - 1;
        setIdx(Math.min(seg, Math.round(self.progress * seg)));
      },
    });
    return () => st.kill();
  }, []);

  const era = ERAS[idx];

  return (
    <section id="ap-era" ref={container} style={{ height: "640vh" }} className="relative">
      <div className="sticky top-0 grid h-screen w-full grid-cols-1 overflow-hidden transition-colors duration-700 md:grid-cols-2" style={{ background: `radial-gradient(circle at 70% 50%, ${era.tone}, var(--void) 75%)` }}>
        {/* left info */}
        <div className="relative z-10 flex flex-col justify-center px-8 py-24 md:px-16">
          <span className="caption" style={{ color: "var(--apex)" }}>Era Timeline · Seven Decades</span>
          <AnimatePresence mode="wait">
            <motion.div key={era.year} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.4 }}>
              <div className="font-display text-[clamp(5rem,14vw,11rem)] leading-none text-[var(--white)]">{era.year}</div>
              <div className="font-heading text-2xl" style={{ color: "var(--apex)" }}>{era.car}</div>
              <div className="font-data mt-1 text-xs tracking-[0.15em] text-[var(--neutral)]">{era.engine}</div>
              <p className="body mt-4 max-w-sm text-sm">{era.desc}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-1.5">
            {ERAS.map((e, i) => <div key={e.year} className="h-1 flex-1 rounded-full transition-all" style={{ background: i === idx ? "var(--apex)" : "rgba(255,255,255,0.12)" }} />)}
          </div>
        </div>

        {/* right car */}
        <div className="relative grid place-items-center px-8">
          <div className="absolute h-[40%] w-[70%] rounded-full" style={{ background: `radial-gradient(circle, var(--apex-glow), transparent 70%)`, filter: "blur(30px)" }} />
          <AnimatePresence mode="wait">
            <motion.div key={era.year} className="relative w-full max-w-xl" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.45 }}>
              <EraCarSVG era={era} color={idx < 2 ? "#d8c9a8" : "#E8002D"} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TEAMS } from "@/data/teams";
import F1Silhouette from "./F1Silhouette";

export default function APGarages() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const t = TEAMS[idx];

  const go = (d: number) => {
    setDir(d);
    setIdx((i) => (i + d + TEAMS.length) % TEAMS.length);
  };

  return (
    <section id="ap-garages" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 transition-colors duration-700" style={{ background: `radial-gradient(circle at 70% 50%, ${t.color}26, var(--void) 70%)` }} />

      <div className="relative z-10 flex min-h-screen flex-col px-6 py-24 md:px-12">
        <div className="flex items-end justify-between">
          <div>
            <span className="caption" style={{ color: "var(--apex)" }}>Team Garages</span>
            <h2 className="h1 mt-2 text-[var(--white)]">THE PIT LANE</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => go(-1)} data-cursor="hover" aria-label="Previous team" className="grid h-11 w-11 place-items-center rounded-full glass text-lg">←</button>
            <button onClick={() => go(1)} data-cursor="hover" aria-label="Next team" className="grid h-11 w-11 place-items-center rounded-full glass text-lg">→</button>
          </div>
        </div>

        <div className="relative mt-10 flex-1">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={t.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -80 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="grid grid-cols-1 items-center gap-10 md:grid-cols-[40fr_60fr]"
            >
              {/* info */}
              <div>
                <div className="font-display text-[clamp(3rem,7vw,6rem)] leading-none" style={{ color: t.color }}>{t.name}</div>
                <div className="font-data mt-1 text-xs tracking-[0.2em] text-[var(--neutral)]">{t.base} · EST. {t.founded}</div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="glass rounded-xl p-4">
                    <div className="caption">Principal</div>
                    <div className="mt-1 text-sm text-[var(--white)]">{t.principal}</div>
                  </div>
                  <div className="glass rounded-xl p-4">
                    <div className="caption">Constructors&apos;</div>
                    <div className="font-data text-3xl leading-none" style={{ color: t.color }}>{t.titles}</div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {t.drivers.map((d) => (
                    <span key={d} className="rounded-full px-4 py-2 text-sm text-[var(--white)]" style={{ background: `${t.color}22`, border: `1px solid ${t.color}55` }}>{d}</span>
                  ))}
                </div>

                <div className="mt-6">
                  <div className="caption mb-2">{t.titleYears}</div>
                  <div className="flex gap-1.5">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <span key={i} className="h-2 w-2 rounded-full" style={{ background: i < t.titles ? t.color : "rgba(255,255,255,0.12)" }} />
                    ))}
                  </div>
                </div>
              </div>

              {/* car */}
              <div className="relative grid h-[40vh] place-items-center">
                <div className="absolute h-[60%] w-[80%] rounded-full" style={{ background: `radial-gradient(circle, ${t.color}33, transparent 70%)`, filter: "blur(20px)" }} />
                <div className="relative w-[90%]" style={{ animation: "garage-drift 6s ease-in-out infinite alternate" }}>
                  <F1Silhouette color={t.color} className="w-full" />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {TEAMS.map((tm, i) => (
            <button key={tm.id} onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }} data-cursor="hover" aria-label={tm.name} className="h-1.5 rounded-full transition-all" style={{ width: i === idx ? 28 : 8, background: i === idx ? t.color : "rgba(255,255,255,0.18)" }} />
          ))}
        </div>
      </div>
      <style>{`@keyframes garage-drift{from{transform:translateX(-3%)}to{transform:translateX(3%)}}`}</style>
    </section>
  );
}

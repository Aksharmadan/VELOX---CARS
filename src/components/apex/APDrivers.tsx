"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DRIVERS, type Driver } from "@/data/drivers";
import Counter, { useInView } from "@/components/ui/Counter";

function Profile({ driver, onBack }: { driver: Driver; onBack: () => void }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  return (
    <motion.div
      ref={ref}
      className="fixed inset-0 z-[200] overflow-y-auto bg-[var(--void)] hide-scrollbar"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 60 }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="pointer-events-none fixed inset-0 grid place-items-center">
        <span className="font-data leading-none" style={{ fontSize: "40vw", color: driver.teamColor, opacity: 0.08 }}>{driver.number}</span>
      </div>

      <div className="absolute right-6 top-6 z-10">
        <button onClick={onBack} data-cursor="hover" className="rounded-full glass px-5 py-2.5 text-sm" style={{ color: driver.teamColor }}>← Back</button>
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-12">
        <div>
          <div className="font-data text-sm tracking-[0.2em]" style={{ color: driver.teamColor }}>{driver.flag} #{driver.number} · {driver.team}</div>
          <h1 className="display-xl mt-2 text-[var(--white)]">{driver.name}</h1>
          <div className="my-6 h-px w-40" style={{ background: driver.teamColor }} />
          <div className="grid grid-cols-4 gap-4">
            {([["Wins", driver.wins], ["Poles", driver.poles], ["Podiums", driver.podiums], ["Titles", driver.titles]] as const).map(([l, v]) => (
              <div key={l}>
                <div className="font-data text-[clamp(2rem,5vw,3.4rem)] leading-none text-[var(--white)]"><Counter to={v} start={inView} /></div>
                <div className="caption mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="glass rounded-2xl p-6">
            <span className="caption">In their words</span>
            <p className="mt-2 font-heading text-2xl italic text-[var(--white)]">&ldquo;{driver.quote}&rdquo;</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <span className="caption">Favourite Circuit</span>
            <div className="font-display mt-1 text-3xl" style={{ color: driver.teamColor }}>{driver.favoriteCircuit}</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <span className="caption">Wins by country</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {driver.winCountries.map((c) => <span key={c} className="rounded-full border border-[var(--border)] px-3 py-1 font-data text-[10px] tracking-[0.1em] text-[var(--neutral)]">{c}</span>)}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function APDrivers() {
  const [active, setActive] = useState<Driver | null>(null);
  return (
    <section id="ap-drivers" className="relative min-h-screen w-full px-6 py-24 md:px-12">
      <span className="caption" style={{ color: "var(--apex)" }}>Driver Universe</span>
      <h2 className="h1 mt-2 text-[var(--white)]">THE GRID</h2>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DRIVERS.map((d) => (
          <button
            key={d.id}
            onClick={() => setActive(d)}
            data-cursor="hover"
            className="group relative overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-2"
            style={{ background: "rgba(12,12,15,1)", border: "1px solid var(--border)" }}
          >
            <div className="relative h-[120px]" style={{ background: `linear-gradient(135deg, ${d.teamColor}4d, transparent)` }}>
              <span className="font-data absolute right-3 top-1 leading-none" style={{ fontSize: "5rem", color: d.teamColor, opacity: 0.5 }}>{d.number}</span>
              <span className="absolute left-5 top-5 text-2xl">{d.flag}</span>
            </div>
            <div className="p-5">
              <div className="font-display text-3xl leading-none text-[var(--white)]">{d.name}</div>
              <div className="font-heading mt-1 text-[11px] tracking-[0.2em]" style={{ color: d.teamColor }}>{d.team} · {d.country}</div>
              <div className="mt-4 flex gap-6 border-t border-[var(--border)] pt-3">
                {([["WINS", d.wins], ["POLES", d.poles], ["PODIUMS", d.podiums]] as const).map(([l, v]) => (
                  <div key={l}>
                    <div className="font-data text-sm text-[var(--white)]">{v}</div>
                    <div className="font-data text-[8px] tracking-[0.15em] text-[var(--neutral)]">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <span className="absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100" style={{ border: `1px solid ${d.teamColor}` }} />
          </button>
        ))}
      </div>

      <AnimatePresence>{active && <Profile driver={active} onBack={() => setActive(null)} />}</AnimatePresence>
    </section>
  );
}

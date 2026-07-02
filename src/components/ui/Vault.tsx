"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { VaultCar } from "@/data/vault";
import { getLenis } from "@/lib/lenis";

const MasterCarViewer = dynamic(() => import("@/components/three/MasterCarViewer"), { ssr: false });

const CARD = 404; // card width (380) + gap (24)

export default function Vault({
  id,
  world,
  modelPath,
  title,
  subtitle,
  cars,
  accentVar,
  ctaLabel,
  ctaTarget,
}: {
  id: string;
  world: "supercar" | "apex";
  modelPath: string;
  title: string;
  subtitle: string;
  cars: VaultCar[];
  accentVar: string;
  ctaLabel: string;
  ctaTarget: string;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [sectionInView, setSectionInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // only run live 3D while the whole section is on screen (frees all GL contexts when scrolled away)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setSectionInView(e.isIntersecting), { rootMargin: "200px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // track which card is centred in the horizontal strip
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / CARD);
      setActive(Math.max(0, Math.min(cars.length - 1, idx)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, [cars.length]);

  const scrollBy = (dir: number) => strip.current?.scrollBy({ left: dir * CARD, behavior: "smooth" });
  const cta = () => {
    const t = document.getElementById(ctaTarget);
    const l = getLenis();
    if (t) l ? l.scrollTo(t) : t.scrollIntoView();
  };

  return (
    <section id={id} ref={sectionRef} className="relative min-h-screen w-full overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at 50% 30%, rgba(var(--accent-r),var(--accent-g),var(--accent-b),0.07), var(--void) 70%)` }} />

      <div className="relative z-10 px-6 md:px-12">
        <div className="flex items-end justify-between">
          <div>
            <span className="caption" style={{ color: accentVar }}>{world === "apex" ? "F1 Vault" : "Supercar Vault"}</span>
            <h2 className="display-xl mt-1 text-[var(--white)]" style={{ fontSize: "clamp(3rem,8vw,6.5rem)" }}>{title}</h2>
            <p className="body mt-1 max-w-md">{subtitle}</p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button onClick={() => scrollBy(-1)} data-cursor="hover" aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full glass text-lg">←</button>
            <button onClick={() => scrollBy(1)} data-cursor="hover" aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full glass text-lg">→</button>
          </div>
        </div>
      </div>

      <div ref={strip} className="relative z-10 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-8 hide-scrollbar md:px-12">
        {cars.map((c, i) => {
          // live 3D only for the focused card and its immediate neighbours, and only while the section is visible
          const live = sectionInView && Math.abs(i - active) <= 1;
          return (
            <article
              key={c.id}
              className="group relative flex w-[380px] flex-shrink-0 snap-center flex-col overflow-hidden rounded-3xl border transition-all duration-500"
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(5,5,6,0.6))",
                borderColor: i === active ? accentVar : "var(--border)",
                transform: i === active ? "translateY(-6px) scale(1.0)" : "scale(0.97)",
                opacity: i === active ? 1 : 0.78,
              }}
            >
              {/* 3D car (live) or styled placeholder */}
              <div className="relative h-[300px] w-full" style={{ background: `radial-gradient(circle at 50% 62%, ${c.color}33, transparent 70%)` }}>
                {live ? (
                  <MasterCarViewer
                    modelPath={modelPath}
                    paintColor={c.color}
                    world={world}
                    lite
                    enableFloat
                    showFloor={false}
                    cameraPosition={world === "apex" ? [4.6, 1.7, 6.2] : [4.8, 1.7, 6]}
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    <div className="h-16 w-16 rounded-full" style={{ background: `radial-gradient(circle at 40% 35%, ${c.color}, ${c.color}22 70%)`, boxShadow: `0 0 60px ${c.color}55`, filter: "blur(2px)" }} />
                    <span className="absolute bottom-4 font-data text-[9px] tracking-[0.2em] text-[var(--neutral)]">SCROLL TO VIEW</span>
                  </div>
                )}
                <div className="pointer-events-none absolute left-5 top-5">
                  <span className="font-data text-[10px] tracking-[0.2em]" style={{ color: accentVar }}>{c.meta}</span>
                </div>
              </div>

              {/* info */}
              <div className="flex flex-1 flex-col p-6">
                <div className="font-display text-2xl tracking-[0.04em]" style={{ color: accentVar }}>{c.brand}</div>
                <div className="font-heading text-lg text-[var(--white)]">{c.model}</div>
                {c.note && <p className="body mt-1 text-xs italic">{c.note}</p>}

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-4">
                  {c.stats.map((s) => (
                    <div key={s.k}>
                      <div className="font-data text-sm text-[var(--white)]">{s.v}</div>
                      <div className="font-data text-[8px] tracking-[0.15em] text-[var(--neutral)]">{s.k}</div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={cta}
                  data-cursor="hover"
                  className="group/btn relative mt-5 overflow-hidden rounded-full border py-3 text-center text-[12px] tracking-[0.2em] transition-colors"
                  style={{ borderColor: accentVar, color: accentVar }}
                >
                  <span className="absolute inset-0 origin-left scale-x-0 transition-transform duration-400 group-hover/btn:scale-x-100" style={{ background: accentVar }} />
                  <span className="relative transition-colors duration-300 group-hover/btn:text-[#050506]">{ctaLabel}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

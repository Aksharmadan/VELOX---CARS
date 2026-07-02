"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useWorld } from "@/context/WorldContext";
import type { World } from "@/context/WorldContext";
import { IMAGES } from "@/lib/images";

type Phase = "logo" | "tagline" | "choose" | "flash";

export default function VeloxIntro() {
  const { enter } = useWorld();
  const root = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLDivElement>(null);
  const topHalf = useRef<HTMLDivElement>(null);
  const botHalf = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("logo");
  const [tagline, setTagline] = useState("");
  const full = "Two worlds. One obsession.";

  // Phase 1 — letters stagger in
  useEffect(() => {
    const letters = lettersRef.current?.querySelectorAll("span");
    if (!letters) return;
    gsap.fromTo(
      letters,
      { opacity: 0, y: 60, filter: "blur(20px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power4.out", stagger: 0.1 }
    );
    const t = setTimeout(() => setPhase("tagline"), 1600);
    return () => clearTimeout(t);
  }, []);

  // Phase 2 — typewriter tagline, then split
  useEffect(() => {
    if (phase !== "tagline") return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTagline(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(id);
        setTimeout(() => {
          // Phase 3 — split the screen open
          gsap.to(topHalf.current, { yPercent: -100, duration: 0.9, ease: "power3.inOut" });
          gsap.to(botHalf.current, { yPercent: 100, duration: 0.9, ease: "power3.inOut", onComplete: () => setPhase("choose") });
        }, 700);
      }
    }, 40);
    return () => clearInterval(id);
  }, [phase]);

  const choose = (w: World) => {
    setPhase("flash");
    const flash = flashRef.current!;
    gsap
      .timeline()
      .set(flash, { background: w === "supercar" ? "#C9A84C" : "#E8002D" })
      .to(flash, { opacity: 1, duration: 0.45, ease: "power2.in" })
      .add(() => enter(w), "+=0.05")
      .to(flash, { opacity: 0, duration: 0.4 }, "+=0.1");
  };

  return (
    <div ref={root} className="fixed inset-0 z-[300] overflow-hidden bg-[var(--void)]">
      {/* CHOOSE screen sits behind the split covers */}
      <div className="absolute inset-0 grid grid-cols-2">
        {/* SUPERCAR */}
        <div className="group relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.scHero} alt="Supercar" className="absolute inset-0 h-full w-full object-cover opacity-50 transition-all duration-700 group-hover:scale-105 group-hover:opacity-70" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,6,0.95), rgba(201,168,76,0.12))" }} />
          {phase === "choose" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center">
              <span className="caption" style={{ color: "var(--supercar)" }}>The Road</span>
              <h2 className="font-display text-[clamp(3rem,8vw,7rem)] leading-none text-[var(--white)]">SUPERCAR</h2>
              <button
                onClick={() => choose("supercar")}
                data-cursor="hover"
                className="border px-10 py-4 font-heading text-sm tracking-[0.25em] transition-all hover:scale-105"
                style={{ borderColor: "var(--supercar)", color: "var(--supercar)" }}
              >
                ENTER ROAD →
              </button>
            </div>
          )}
        </div>
        {/* APEX */}
        <div className="group relative overflow-hidden border-l border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.apHero} alt="Formula 1" className="absolute inset-0 h-full w-full object-cover opacity-50 transition-all duration-700 group-hover:scale-105 group-hover:opacity-70" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,6,0.95), rgba(232,0,45,0.12))" }} />
          {phase === "choose" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center">
              <span className="caption" style={{ color: "var(--apex)" }}>The Race</span>
              <h2 className="font-display text-[clamp(3rem,8vw,7rem)] leading-none text-[var(--white)]">APEX F1</h2>
              <button
                onClick={() => choose("apex")}
                data-cursor="hover"
                className="border px-10 py-4 font-heading text-sm tracking-[0.25em] transition-all hover:scale-105"
                style={{ borderColor: "var(--apex)", color: "var(--apex)" }}
              >
                ENTER RACE →
              </button>
            </div>
          )}
        </div>
      </div>

      {phase === "choose" && (
        <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 text-center">
          <span className="caption text-[var(--white)]">Choose your world</span>
        </div>
      )}

      {/* split covers (logo + tagline live on top half) */}
      <div ref={topHalf} className="absolute left-0 top-0 z-20 flex h-1/2 w-full items-end justify-center bg-[var(--void)]">
        <div className="translate-y-1/2 text-center">
          <div ref={lettersRef} className="font-display text-[clamp(4rem,16vw,13rem)] leading-none tracking-[0.06em] text-[var(--white)]">
            {"VELOX".split("").map((c, i) => (
              <span key={i} className="inline-block" style={{ color: i % 2 ? "var(--supercar)" : "var(--white)" }}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div ref={botHalf} className="absolute bottom-0 left-0 z-20 flex h-1/2 w-full items-start justify-center bg-[var(--void)]">
        <div className="-translate-y-8 pt-10 text-center">
          <p className="font-data text-sm tracking-[0.35em] text-[var(--neutral)] md:text-base">
            {tagline}
            {phase === "tagline" && <span className="animate-pulse">_</span>}
          </p>
        </div>
      </div>

      {/* flash */}
      <div ref={flashRef} className="pointer-events-none absolute inset-0 z-30 opacity-0" style={{ background: "#C9A84C" }} />
    </div>
  );
}

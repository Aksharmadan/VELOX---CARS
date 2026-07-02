"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { getLenis } from "@/lib/lenis";
import { playEngineHover } from "@/lib/engineSound";
import ParticleField from "./ParticleField";

interface HeroBtn {
  label: string;
  to?: string;
  primary?: boolean;
}

export default function CinematicHero({
  id,
  kicker,
  title,
  titleAccent,
  line1,
  line2,
  image,
  accentVar = "var(--accent)",
  buttons,
  overlay,
  engineVariant,
  rightVisual,
}: {
  id: string;
  kicker: string;
  title: string;
  titleAccent: string;
  line1: string;
  line2: string;
  image: string;
  accentVar?: string;
  buttons: HeroBtn[];
  overlay?: ReactNode;
  engineVariant?: "supercar" | "f1";
  rightVisual?: ReactNode;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 20 });
  const y = useSpring(my, { stiffness: 60, damping: 20 });

  const wrap = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    mx.set((e.clientX - cx) * -0.02);
    my.set((e.clientY - cy) * -0.02);
  };

  const go = (sel?: string) => {
    if (!sel) return;
    const el = document.getElementById(sel);
    const lenis = getLenis();
    if (el) lenis ? lenis.scrollTo(el) : el.scrollIntoView();
  };

  return (
    <section
      id={id}
      ref={wrap}
      onMouseMove={onMove}
      className="relative grid min-h-screen w-full grid-cols-1 overflow-hidden md:grid-cols-2"
    >
      {/* LEFT — copy */}
      <div className="relative z-10 flex flex-col justify-center px-8 py-28 md:px-16 lg:px-20">
        <div className="mb-6 flex items-center gap-4">
          <span className="h-px w-10" style={{ background: accentVar }} />
          <span className="font-heading text-[13px] uppercase tracking-[0.4em]" style={{ color: accentVar }}>
            {kicker}
          </span>
        </div>
        <h1 className="font-display leading-[0.85]">
          <span className="block text-[clamp(4rem,9vw,8rem)] text-[var(--white)]">{title}</span>
          <span className="block text-[clamp(4rem,9vw,8rem)]" style={{ color: accentVar }}>{titleAccent}</span>
        </h1>
        <span className="my-7 block h-px w-20" style={{ background: accentVar }} />
        <p className="max-w-sm font-body text-[1.05rem] font-light leading-relaxed text-[var(--neutral)]">
          {line1}
          <br />
          {line2}
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          {buttons.map((b) => (
            <button
              key={b.label}
              onClick={() => go(b.to)}
              data-cursor="hover"
              className="group relative h-[52px] min-w-[170px] overflow-hidden font-heading text-[13px] tracking-[0.2em] transition-all"
              style={
                b.primary
                  ? { background: accentVar, color: "#050506" }
                  : { border: `1px solid ${accentVar}`, color: accentVar, background: "transparent" }
              }
            >
              {!b.primary && (
                <span className="absolute inset-0 origin-left scale-x-0 transition-transform duration-400 group-hover:scale-x-100" style={{ background: accentVar }} />
              )}
              <span className="relative transition-colors duration-300 group-hover:text-[#050506]">{b.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT — image + parallax + particles */}
      <div
        className="relative h-[50vh] w-full overflow-hidden md:absolute md:right-0 md:top-0 md:h-full md:w-[55%]"
        onMouseEnter={engineVariant ? () => playEngineHover(engineVariant) : undefined}
      >
        <ParticleField count={60} />
        {rightVisual ? (
          <div className="absolute inset-0">{rightVisual}</div>
        ) : (
          <motion.div className="absolute inset-[-6%]" style={{ x, y }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={`${title} ${titleAccent}`} className="h-full w-full object-cover" />
          </motion.div>
        )}
        {/* left fade into the text panel */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--void) 0%, transparent 35%)" }} />
        <div className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(to bottom, var(--void), transparent 20%, transparent 80%, var(--void))" }} />
        {/* vignette */}
        <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 160px rgba(0,0,0,0.7)" }} />
      </div>

      {/* animated car canvas + world-specific overlays */}
      {overlay}

      {/* scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-heading text-[10px] tracking-[0.4em] text-[var(--neutral)]">SCROLL</span>
        <span className="h-14 w-px" style={{ background: accentVar, animation: "pulse-line 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}

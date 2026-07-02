"use client";

import { useEffect, useState } from "react";
import { useWorld } from "@/context/WorldContext";
import { sectionsFor } from "@/data/sections";
import { getLenis } from "@/lib/lenis";
import WorldSwitcher from "@/components/switcher/WorldSwitcher";

export default function Navbar() {
  const { world } = useWorld();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const sections = sectionsFor(world);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = sections.findIndex((s) => s.id === e.target.id);
            if (idx >= 0) setActive(idx);
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections, world]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    const lenis = getLenis();
    if (el) lenis ? lenis.scrollTo(el, { offset: 0 }) : el.scrollIntoView();
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-[150] flex items-center justify-between px-5 py-4 transition-all duration-500 md:px-8"
        style={{
          background: scrolled ? "rgba(5,5,6,0.55)" : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        {/* wordmark */}
        <button
          onClick={() => go(sections[0].id)}
          data-cursor="hover"
          className="font-display text-2xl tracking-[0.18em] transition-colors"
          style={{ color: "var(--accent)" }}
        >
          VELOX
        </button>

        {/* center dots */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2.5 lg:flex">
          {sections.map((s, i) => (
            <button
              key={s.id}
              onClick={() => go(s.id)}
              data-cursor="hover"
              aria-label={s.label}
              title={s.label}
              className="group relative grid place-items-center p-1"
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: i === active ? 22 : 6,
                  height: 6,
                  background: i === active ? "var(--accent)" : "rgba(255,255,255,0.25)",
                  boxShadow: i === active ? "0 0 10px var(--accent-glow)" : "none",
                }}
              />
            </button>
          ))}
        </nav>

        {/* right cluster */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <WorldSwitcher />
          </div>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            data-cursor="hover"
            aria-label="Menu"
            className="grid h-9 w-9 place-items-center rounded-full glass lg:hidden"
            style={{ color: "var(--white)" }}
          >
            <div className="flex flex-col gap-1">
              <span className="h-px w-4 bg-current" />
              <span className="h-px w-4 bg-current" />
              <span className="h-px w-4 bg-current" />
            </div>
          </button>
        </div>
      </header>

      {/* mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[140] flex flex-col items-center justify-center gap-4 bg-[var(--void)]/95 backdrop-blur-xl lg:hidden">
          <div className="mb-4 sm:hidden">
            <WorldSwitcher />
          </div>
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => go(s.id)}
              className="font-heading text-2xl"
              style={{ color: "var(--white)" }}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

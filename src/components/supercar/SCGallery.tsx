"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { IMAGES } from "@/lib/images";

const CAPTIONS = ["Apex", "Coast Run", "Night City", "Circuit", "Riviera", "Detail"];

export default function SCGallery() {
  const section = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState<string | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const el = strip.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${dist()}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="sc-gallery" ref={section} className="relative min-h-screen w-full overflow-hidden">
      <div className="flex h-screen flex-col justify-center">
        <div className="px-6 pb-6 md:px-12">
          <span className="caption">The Collection</span>
          <h2 className="h1 mt-2 text-[var(--white)]">DRIVE THROUGH</h2>
        </div>
        <div ref={strip} className="flex items-center gap-6 px-6 md:px-12" style={{ width: "max-content" }}>
          {IMAGES.gallery.map((src, i) => (
            <div key={i} className="flex items-center gap-6">
              <button
                onClick={() => setLight(src)}
                data-cursor="hover"
                className="group relative h-[62vh] overflow-hidden rounded-xl"
                style={{ aspectRatio: "4 / 3" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={CAPTIONS[i]} className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110" />
                <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 80px rgba(0,0,0,0.5)" }} />
                <div className="absolute bottom-4 left-4">
                  <span className="font-data text-[10px] tracking-[0.2em]" style={{ color: "var(--supercar)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <div className="font-heading text-lg text-[var(--white)]">{CAPTIONS[i]}</div>
                </div>
              </button>
              {i < IMAGES.gallery.length - 1 && <span className="h-[40vh] w-px" style={{ background: "rgba(201,168,76,0.3)" }} />}
            </div>
          ))}
        </div>
      </div>

      {light && (
        <div className="fixed inset-0 z-[250] grid place-items-center bg-black/92 p-6" onClick={() => setLight(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={light.replace("w=800", "w=1600")} alt="" className="max-h-[85vh] max-w-[92vw] rounded-xl shadow-2xl" />
          <button aria-label="Close" className="absolute right-8 top-8 text-2xl text-white" data-cursor="hover">✕</button>
        </div>
      )}
    </section>
  );
}

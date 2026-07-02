"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

let registered = false;
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, Flip);
  registered = true;
}

export { gsap, ScrollTrigger, Flip };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scramble text from random chars to the resolved target. */
export function scrambleText(
  el: HTMLElement,
  target: string,
  duration = 0.9
): gsap.core.Tween | null {
  if (!el) return null;
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>—#@";
  const state = { p: 0 };
  return gsap.to(state, {
    p: 1,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      const reveal = Math.floor(state.p * target.length);
      let out = "";
      for (let i = 0; i < target.length; i++) {
        if (i < reveal || target[i] === " ") out += target[i];
        else out += chars[Math.floor(Math.random() * chars.length)];
      }
      el.textContent = out;
    },
    onComplete: () => {
      el.textContent = target;
    },
  });
}

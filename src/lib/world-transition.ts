"use client";

import { gsap } from "./gsap";
import type { World } from "@/context/WorldContext";

/**
 * Cinematic world transition — a "camera cut".
 * 1. A full-screen overlay fades in (0.3s).
 * 2. While covered: world swaps + accent CSS vars animate gold↔red.
 * 3. A thin accent line sweeps L→R across the cover (0.4s).
 * 4. Overlay fades out (0.3s). New world revealed. ~0.8s total.
 */

const GOLD = { r: 201, g: 168, b: 76 };
const RED = { r: 232, g: 0, b: 45 };

function applyAccent(p: number) {
  const r = Math.round(GOLD.r + (RED.r - GOLD.r) * p);
  const g = Math.round(GOLD.g + (RED.g - GOLD.g) * p);
  const b = Math.round(GOLD.b + (RED.b - GOLD.b) * p);
  const root = document.documentElement;
  root.style.setProperty("--accent", `rgb(${r},${g},${b})`);
  root.style.setProperty("--accent-glow", `rgba(${r},${g},${b},0.25)`);
  root.style.setProperty("--accent-r", String(r));
  root.style.setProperty("--accent-g", String(g));
  root.style.setProperty("--accent-b", String(b));
}

let running = false;

export function runWorldTransition(
  from: World,
  to: World,
  opts?: { onMidpoint?: () => void; onComplete?: () => void; instant?: boolean }
): Promise<void> {
  const endP = to === "apex" ? 1 : 0;
  const accent = to === "apex" ? "#E8002D" : "#C9A84C";

  if (opts?.instant) {
    applyAccent(endP);
    document.documentElement.setAttribute("data-world", to);
    return Promise.resolve();
  }
  if (running) return Promise.resolve();
  running = true;

  // overlay
  const overlay = document.createElement("div");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:9999;background:#000;opacity:0;pointer-events:none;display:grid;place-items:center";
  const line = document.createElement("div");
  line.style.cssText = `height:2px;width:100%;transform:scaleX(0);transform-origin:left center;background:${accent};box-shadow:0 0 24px ${accent}`;
  overlay.appendChild(line);
  document.body.appendChild(overlay);

  const startP = from === "apex" ? 1 : 0;
  const state = { p: startP };

  return new Promise((resolve) => {
    gsap
      .timeline({
        onComplete: () => {
          overlay.remove();
          running = false;
          opts?.onComplete?.();
          resolve();
        },
      })
      .to(overlay, { opacity: 0.96, duration: 0.3, ease: "power2.in" })
      .add(() => {
        document.documentElement.setAttribute("data-world", to);
        opts?.onMidpoint?.();
      })
      .to(state, {
        p: endP,
        duration: 0.4,
        ease: "power2.inOut",
        onUpdate: () => applyAccent(state.p),
      }, "<")
      .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power3.inOut" }, "<")
      .to(line, { opacity: 0, duration: 0.2 })
      .to(overlay, { opacity: 0, duration: 0.3, ease: "power2.out" }, "<");
  });
}

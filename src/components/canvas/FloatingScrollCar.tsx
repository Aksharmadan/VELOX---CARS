"use client";

import { useEffect, useRef } from "react";
import { useWorld } from "@/context/WorldContext";
import { drawSupercarSide, drawF1Side } from "@/lib/drawCar";

interface P { x: number; y: number; vx: number; vy: number; life: number; size: number; }

export default function FloatingScrollCar() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { world, entered } = useWorld();
  const worldRef = useRef(world);
  worldRef.current = world;

  useEffect(() => {
    if (typeof window === "undefined" || !entered) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = 200;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    let lastScroll = window.scrollY;
    let speed = 0; // scroll delta magnitude (smoothed)
    let rot = 0;
    const particles: P[] = [];

    let raf = 0;
    const frame = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const prog = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      speed += (Math.abs(delta) - speed) * 0.2;
      rot += 0.04 + speed * 0.01;

      const color = worldRef.current === "apex" ? "232,0,45" : "201,168,76";
      const carX = w - prog * (w + 600) + 300;
      const carY = h * 0.55;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // shadow (wider when faster)
      ctx.save();
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.ellipse(carX, carY + 4, 130 + speed * 1.5, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fill();
      ctx.restore();

      // emit exhaust
      const emit = speed > 30 ? 5 : speed > 4 ? 1 : 0;
      for (let i = 0; i < emit; i++) {
        particles.push({
          x: carX + 130, y: carY - 10, vx: Math.random() * -3 - 1,
          vy: (Math.random() - 0.5) * 1.5, life: 1, size: Math.random() * 6 + 2,
        });
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.025; p.size *= 1.01;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${p.life * 0.5})`;
        ctx.fill();
      }

      // motion blur ghosts mid-screen
      const drawFn = worldRef.current === "apex" ? drawF1Side : drawSupercarSide;
      if (prog > 0.4 && prog < 0.6) {
        [3, 2, 1].forEach((o, idx) => {
          ctx.globalAlpha = [0.05, 0.15, 0.3][idx];
          drawFn(ctx, carX - o * 14, carY, { color, rotation: rot, scale: 0.5 });
        });
        ctx.globalAlpha = 1;
      }
      drawFn(ctx, carX, carY, { color, rotation: rot, scale: 0.5 });

      speed *= 0.9;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [entered]);

  if (!entered) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ position: "fixed", left: 0, bottom: 60, width: "100vw", height: 200, zIndex: 50, pointerEvents: "none" }}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";
import { drawSupercarSide, drawF1Side } from "@/lib/drawCar";

export default function HeroCarCanvas({ variant }: { variant: "supercar" | "f1" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const color = variant === "f1" ? "232,0,45" : "201,168,76";
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMove);

    let launch = 0; // launch offset (px), animates to 0
    const onLaunch = () => { if (variant === "f1") launch = -1600; };
    window.addEventListener("velox-launch", onLaunch as EventListener);

    let rot = 0;
    let curX = 0;
    let raf = 0;
    const speedLines = Array.from({ length: 8 }).map(() => ({ x: Math.random() * 400, y: Math.random(), len: 40 + Math.random() * 80 }));
    const start = performance.now();

    const frame = (now: number) => {
      const time = (now - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const baseY = h * 0.62 + Math.sin(time * 0.8) * 3;
      const targetX = w * 0.5 + pointer.x * w * 0.05;
      curX += (targetX - curX) * 0.06;
      launch += (0 - launch) * 0.06;
      const cx = curX + launch;
      rot += 0.02;
      const scale = Math.min(1, w / 620);

      // speed lines behind the car
      ctx.save();
      speedLines.forEach((s) => {
        s.x -= 6;
        if (s.x < -s.len) s.x = w + Math.random() * 100;
        const y = baseY - 30 - s.y * 120;
        const g = ctx.createLinearGradient(s.x, y, s.x + s.len, y);
        g.addColorStop(0, `rgba(${color},0)`);
        g.addColorStop(1, `rgba(${color},0.12)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x, y);
        ctx.lineTo(s.x + s.len, y);
        ctx.stroke();
      });
      ctx.restore();

      // headlight beams
      ctx.save();
      ctx.globalAlpha = 0.15;
      const beamG = ctx.createLinearGradient(cx - 220 * scale, baseY - 40, cx - 420 * scale, baseY - 40 + pointer.y * 60);
      beamG.addColorStop(0, `rgba(${color},0.6)`);
      beamG.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = beamG;
      ctx.beginPath();
      ctx.moveTo(cx - 210 * scale, baseY - 50);
      ctx.lineTo(cx - 430 * scale, baseY - 90 + pointer.y * 80);
      ctx.lineTo(cx - 430 * scale, baseY + 20 + pointer.y * 80);
      ctx.lineTo(cx - 210 * scale, baseY - 25);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      if (variant === "f1") drawF1Side(ctx, cx, baseY, { color, rotation: rot, scale });
      else drawSupercarSide(ctx, cx, baseY, { color, rotation: rot, scale });

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("velox-launch", onLaunch as EventListener);
    };
  }, [variant]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ position: "absolute", inset: 0, zIndex: 2, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}

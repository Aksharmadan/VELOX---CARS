"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/components/ui/Counter";

const RADIO = [
  "Box this lap, box this lap.",
  "Copy, Soft tyre going on.",
  "Gap to P3 is 2.4 seconds and closing.",
  "Watch your engine modes, Mode 8.",
  "Push now, push now. He has no more tyres.",
  "Brilliant lap. Purple in sector two.",
];

const TIRE_COLORS = ["#2a6cff", "#1ec773", "#e8c200", "#e8002d"];

export default function APTelemetry() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const [t, setT] = useState({ speed: 0, rpm: 0, gear: 1, throttle: 0, brake: 0, ers: 0, drs: false });
  const [tireTemps, setTireTemps] = useState([0, 0, 0, 0]);
  const [radioIdx, setRadioIdx] = useState(0);
  const [lapTime, setLapTime] = useState(0);
  const phase = useRef(0);

  // SIMULATE LAP — runs a lap timer for ~9s on click
  const lapStart = useRef(0);
  const lapRaf = useRef(0);
  const runLap = () => {
    cancelAnimationFrame(lapRaf.current);
    lapStart.current = performance.now();
    const tick = (now: number) => {
      const el = (now - lapStart.current) / 1000;
      setLapTime(el);
      if (el < 9) lapRaf.current = requestAnimationFrame(tick);
    };
    lapRaf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(lapRaf.current), []);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    let last = 0;
    const loop = (time: number) => {
      if (time - last > 50) {
        last = time;
        phase.current += 0.02;
        const p = phase.current;
        // simulated lap: throttle/brake oscillation
        const corner = (Math.sin(p) + 1) / 2; // 0..1
        const throttle = Math.max(0, Math.sin(p) > 0 ? 1 : 0.1) * (0.6 + 0.4 * Math.abs(Math.sin(p * 2)));
        const brake = Math.sin(p) < -0.3 ? (0.5 + 0.5 * Math.abs(Math.sin(p * 3))) : 0;
        const speed = Math.round(120 + corner * 227);
        const rpm = Math.round(9000 + throttle * 6000);
        const gear = Math.min(8, Math.max(1, Math.round(1 + corner * 7)));
        const ers = (Math.sin(p * 0.7) + 1) / 2;
        const drs = corner > 0.85;
        setT({ speed, rpm, gear, throttle, brake, ers, drs });
        setTireTemps([
          80 + corner * 40 + Math.sin(p * 2) * 10,
          80 + corner * 38,
          85 + corner * 42,
          85 + corner * 40 + Math.cos(p * 2) * 10,
        ]);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const radioTimer = setInterval(() => setRadioIdx((i) => (i + 1) % RADIO.length), 3500);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(radioTimer);
    };
  }, [inView]);

  // speed dial arc
  const speedPct = t.speed / 360;
  const arc = 270; // degrees
  const dash = 2 * Math.PI * 80;

  const tempColor = (temp: number) => {
    if (temp < 90) return "#2a6cff";
    if (temp < 115) return "#1ec773";
    if (temp < 130) return "#e8c200";
    return "#e8002d";
  };

  return (
    <section id="ap-telemetry" ref={ref} className="scanlines relative min-h-screen w-full overflow-hidden px-6 py-24 md:px-12" style={{ animation: "heartbeat 3s ease-in-out infinite" }}>
      {/* carbon side panels */}
      <div className="tex-carbon pointer-events-none absolute left-0 top-0 hidden h-full w-16 opacity-60 md:block" />
      <div className="tex-carbon pointer-events-none absolute right-0 top-0 hidden h-full w-16 opacity-60 md:block" />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="caption" style={{ color: "var(--apex)" }}>Live Telemetry</span>
            <h2 className="h1 mt-2 text-[var(--white)]">THE COCKPIT FEED</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="caption">Lap Time</div>
              <div className="font-data text-[2rem] leading-none" style={{ color: "var(--apex)" }}>{lapTime.toFixed(3)}</div>
            </div>
            <button onClick={runLap} data-cursor="hover" className="rounded-full px-6 py-3 text-xs font-semibold tracking-[0.15em]" style={{ background: "var(--apex)", color: "#050506" }}>
              ▶ SIMULATE LAP
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* SPEED dial */}
          <div className="glass flex flex-col items-center justify-center rounded-2xl p-8">
            <svg viewBox="0 0 200 200" className="w-48">
              <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" strokeDasharray={`${(dash * arc) / 360} ${dash}`} transform="rotate(135 100 100)" />
              <circle cx="100" cy="100" r="80" fill="none" stroke="var(--apex)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${dash * (arc / 360) * speedPct} ${dash}`} transform="rotate(135 100 100)" style={{ filter: "drop-shadow(0 0 6px var(--apex))", transition: "stroke-dasharray 0.1s linear" }} />
              <text x="100" y="96" textAnchor="middle" className="font-data" fill="#f0f0f2" fontSize="38">{t.speed}</text>
              <text x="100" y="120" textAnchor="middle" className="font-data" fill="#8a8a96" fontSize="11" letterSpacing="2">KPH</text>
            </svg>
          </div>

          {/* RPM + GEAR */}
          <div className="glass flex items-center justify-around rounded-2xl p-8">
            <div className="flex flex-col items-center">
              <span className="caption mb-3">RPM</span>
              <div className="flex h-44 w-8 flex-col-reverse overflow-hidden rounded bg-white/5">
                <div
                  className="w-full transition-all duration-100"
                  style={{
                    height: `${(t.rpm / 15000) * 100}%`,
                    background: t.rpm > 14500 ? "var(--apex)" : "linear-gradient(to top, #1ec773, #e8c200)",
                    boxShadow: t.rpm > 14500 ? "0 0 16px var(--apex)" : "none",
                  }}
                />
              </div>
              <span className="font-data mt-2 text-xs text-[var(--white)]">{t.rpm.toLocaleString()}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="caption mb-3">Gear</span>
              <div className="grid h-24 w-24 place-items-center rounded-xl border" style={{ borderColor: "var(--apex)" }}>
                <span className="font-data text-6xl text-[var(--white)]">{t.gear}</span>
              </div>
            </div>
          </div>

          {/* THROTTLE / BRAKE / DRS */}
          <div className="glass flex flex-col justify-center gap-4 rounded-2xl p-8">
            {[
              { label: "Throttle", v: t.throttle, color: "#1ec773" },
              { label: "Brake", v: t.brake, color: "#e8002d" },
            ].map((b) => (
              <div key={b.label}>
                <div className="flex justify-between">
                  <span className="caption">{b.label}</span>
                  <span className="font-data text-xs text-[var(--white)]">{Math.round(b.v * 100)}%</span>
                </div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full transition-all duration-100" style={{ width: `${b.v * 100}%`, background: b.color }} />
                </div>
              </div>
            ))}
            <div className="mt-2 flex items-center justify-between">
              <span className="caption">DRS</span>
              <span className="rounded-full px-4 py-1 font-data text-xs tracking-[0.2em] transition-all" style={{ background: t.drs ? "var(--apex)" : "rgba(255,255,255,0.06)", color: t.drs ? "#fff" : "var(--neutral)" }}>
                {t.drs ? "OPEN" : "CLOSED"}
              </span>
            </div>
          </div>

          {/* ERS */}
          <div className="glass rounded-2xl p-6 lg:col-span-2">
            <span className="caption">ERS · Energy Deployment</span>
            <div className="mt-4 flex items-center gap-3">
              <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-white/5">
                <div className="h-full rounded-full" style={{ width: `${t.ers * 100}%`, background: "linear-gradient(90deg,#2a6cff,#1ec773,#e8c200)" }} />
                <div className="absolute inset-0" style={{ background: "repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 10px)", animation: "scan 1s linear infinite" }} />
              </div>
              <span className="font-data text-xs text-[var(--white)]">{Math.round(t.ers * 100)}%</span>
            </div>
          </div>

          {/* TIRE TEMPS */}
          <div className="glass rounded-2xl p-6">
            <span className="caption">Tyre Temps</span>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {["FL", "FR", "RL", "RR"].map((pos, i) => (
                <div key={pos} className="flex items-center justify-between rounded-lg p-2" style={{ background: `${tempColor(tireTemps[i])}22` }}>
                  <span className="font-data text-[10px] text-[var(--neutral)]">{pos}</span>
                  <span className="h-4 w-4 rounded" style={{ background: tempColor(tireTemps[i]), boxShadow: `0 0 8px ${tempColor(tireTemps[i])}` }} />
                  <span className="font-data text-xs text-[var(--white)]">{Math.round(tireTemps[i])}°</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* radio strip */}
        <div className="mt-6 flex items-center gap-3 overflow-hidden rounded-full glass px-5 py-3">
          <span className="font-data text-[10px] tracking-[0.2em]" style={{ color: "var(--apex)" }}>● RADIO</span>
          <span key={radioIdx} className="font-data animate-[float-y_0.4s_ease] text-sm text-[var(--white)]">{RADIO[radioIdx]}</span>
        </div>
      </div>
    </section>
  );
}

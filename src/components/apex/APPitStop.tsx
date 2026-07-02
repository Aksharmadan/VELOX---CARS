"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { getAudio } from "@/lib/audio";

const RECORD = 1.82;
const TIRES = [
  { id: "fl", cx: 70, cy: 60 },
  { id: "fr", cx: 230, cy: 60 },
  { id: "rl", cx: 70, cy: 240 },
  { id: "rr", cx: 230, cy: 240 },
];

type State = "idle" | "running" | "done";

export default function APPitStop() {
  const [state, setState] = useState<State>("idle");
  const [changed, setChanged] = useState<Record<string, boolean>>({});
  const [elapsed, setElapsed] = useState(0);
  const [board, setBoard] = useState<number[]>([]);
  const startTime = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    const saved = localStorage.getItem("velox-pitstop");
    if (saved) setBoard(JSON.parse(saved));
  }, []);

  const tick = () => {
    setElapsed((Date.now() - startTime.current) / 1000);
    raf.current = requestAnimationFrame(tick);
  };

  const reset = () => {
    cancelAnimationFrame(raf.current);
    setChanged({});
    setElapsed(0);
    setState("idle");
  };

  const tapTire = (id: string) => {
    if (state === "done" || changed[id]) return;
    getAudio().sfx("airgun");
    if (state === "idle") {
      setState("running");
      startTime.current = Date.now();
      raf.current = requestAnimationFrame(tick);
    }
    const nextChanged = { ...changed, [id]: true };
    setChanged(nextChanged);
    if (Object.keys(nextChanged).length === 4) {
      cancelAnimationFrame(raf.current);
      const final = (Date.now() - startTime.current) / 1000;
      setElapsed(final);
      setState("done");
      getAudio().sfx("rev");
      const nb = [...board, final].sort((a, b) => a - b).slice(0, 10);
      setBoard(nb);
      localStorage.setItem("velox-pitstop", JSON.stringify(nb));
    }
  };

  const share = () => {
    const text = `I changed all 4 tyres in ${elapsed.toFixed(2)}s on VELOX APEX. Red Bull's record is ${RECORD}s. Beat me.`;
    navigator.clipboard?.writeText(text);
  };

  const delta = (elapsed - RECORD).toFixed(2);

  return (
    <section id="ap-pitstop" className="relative flex min-h-screen w-full items-center px-6 py-24 md:px-12">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="caption" style={{ color: "var(--apex)" }}>Pit Stop Challenge</span>
          <h2 className="h1 mt-2 text-[var(--white)]">BEAT THE CLOCK</h2>
          <p className="body mt-3 max-w-md">
            The fastest pit stop in history is <span className="accent-text font-data">1.82s</span> (Red Bull, 2023). Tap all four tyres as fast as you can.
          </p>

          <div className="mt-8 font-data text-[clamp(3rem,9vw,7rem)] leading-none text-[var(--white)]">
            {elapsed.toFixed(2)}<span className="text-2xl text-[var(--neutral)]">s</span>
          </div>

          {state === "done" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className="mt-2 font-data text-sm" style={{ color: "var(--apex)" }}>
                Red Bull&apos;s record: {RECORD}s. You&apos;re {delta}s behind.
              </p>
              <div className="mt-5 flex gap-3">
                <button onClick={reset} data-cursor="hover" className="rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.15em] text-[var(--void)]" style={{ background: "var(--apex)" }}>
                  TRY AGAIN
                </button>
                <button onClick={share} data-cursor="hover" className="rounded-full border px-6 py-2.5 text-xs tracking-[0.15em]" style={{ borderColor: "var(--apex)", color: "var(--apex)" }}>
                  SHARE TIME
                </button>
              </div>
            </motion.div>
          )}
          {state === "idle" && <p className="mt-3 caption">Tap a tyre to start the clock.</p>}
        </div>

        {/* car */}
        <div className="relative mx-auto w-full max-w-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            {/* pit box */}
            <rect x="20" y="20" width="260" height="260" fill="none" stroke="rgba(255,255,255,0.1)" strokeDasharray="6 6" />
            {/* car body top-down */}
            <rect x="120" y="40" width="60" height="220" rx="24" fill="#15151a" stroke="#2a2a30" />
            <rect x="110" y="90" width="80" height="50" rx="8" fill="#0a0a0c" />
            <rect x="100" y="250" width="100" height="14" rx="4" fill="#222" />
            <rect x="105" y="40" width="90" height="10" rx="4" fill="#222" />
            <circle cx="150" cy="160" r="16" fill="#0a0a0c" stroke="var(--apex)" strokeWidth="1" />
            {/* tires */}
            {TIRES.map((tr) => {
              const done = changed[tr.id];
              return (
                <g key={tr.id} onClick={() => tapTire(tr.id)} style={{ cursor: "none" }}>
                  <circle
                    cx={tr.cx}
                    cy={tr.cy}
                    r="26"
                    fill={done ? "#1ec77322" : "#e8002d22"}
                    stroke={done ? "#1ec773" : "#e8002d"}
                    strokeWidth="3"
                    style={{ filter: `drop-shadow(0 0 8px ${done ? "#1ec773" : "#e8002d"})`, transition: "all 0.3s" }}
                  >
                    {!done && <animate attributeName="r" values="24;28;24" dur="1.2s" repeatCount="indefinite" />}
                  </circle>
                  <circle cx={tr.cx} cy={tr.cy} r="10" fill={done ? "#1ec773" : "#e8002d"} style={{ transition: "all 0.3s" }} />
                  <text x={tr.cx} y={tr.cy + 4} textAnchor="middle" fontSize="9" fill="#fff" className="font-data uppercase">{tr.id}</text>
                </g>
              );
            })}
          </svg>

          {state === "done" && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 h-2 w-2"
                  style={{ background: i % 2 ? "#e8002d" : "#c9a84c" }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x: (Math.random() - 0.5) * 400, y: (Math.random() - 0.5) * 400, opacity: 0, rotate: Math.random() * 540 }}
                  transition={{ duration: 1.2 + Math.random() }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* leaderboard */}
      {board.length > 0 && (
        <div className="absolute bottom-6 right-6 hidden w-56 glass rounded-2xl p-4 md:block">
          <span className="caption">Your Best Stops</span>
          <ol className="mt-2 space-y-1">
            {board.slice(0, 5).map((b, i) => (
              <li key={i} className="flex justify-between font-data text-xs">
                <span className="text-[var(--neutral)]">P{i + 1}</span>
                <span className="text-[var(--white)]">{b.toFixed(2)}s</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

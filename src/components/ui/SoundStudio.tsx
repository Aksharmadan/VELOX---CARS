"use client";

import { useEffect, useRef, useState } from "react";
import { getAudio, type EngineVoice } from "@/lib/audio";

export interface Channel {
  id: string;
  name: string;
  tag: string;
  profile: {
    freqs: number[];
    type: OscillatorType;
    noise?: boolean;
    noiseFreq?: number;
    wobble?: number;
  };
}

export default function SoundStudio({
  id,
  title,
  channels,
  accent = "var(--accent)",
}: {
  id: string;
  title: string;
  channels: Channel[];
  accent?: string;
}) {
  const voices = useRef<Record<string, EngineVoice>>({});
  const canvases = useRef<Record<string, HTMLCanvasElement | null>>({});
  const [levels, setLevels] = useState<Record<string, number>>(() =>
    Object.fromEntries(channels.map((c) => [c.id, 0]))
  );
  const [muted, setMuted] = useState<Record<string, boolean>>({});
  const [solo, setSolo] = useState<string | null>(null);
  const [master, setMaster] = useState(0.8);
  const [ready, setReady] = useState(false);

  const ensure = () => {
    if (ready) return;
    getAudio().setMuted(false);
    channels.forEach((c) => {
      voices.current[c.id] = getAudio().makeVoice(c.profile);
    });
    setReady(true);
  };

  // apply gains
  useEffect(() => {
    if (!ready) return;
    const soloActive = solo !== null;
    channels.forEach((c) => {
      const v = voices.current[c.id];
      if (!v) return;
      const audible = soloActive ? solo === c.id : !muted[c.id];
      const g = audible ? levels[c.id] * master : 0;
      const ctx = getAudio().context;
      v.gain.gain.setTargetAtTime(g, ctx.currentTime, 0.05);
    });
  }, [levels, muted, solo, master, ready, channels]);

  // waveform draw loop
  useEffect(() => {
    let raf = 0;
    const buf = new Uint8Array(128);
    const draw = () => {
      channels.forEach((c) => {
        const cv = canvases.current[c.id];
        const v = voices.current[c.id];
        if (!cv) return;
        const ctx = cv.getContext("2d")!;
        const w = (cv.width = cv.clientWidth * 2);
        const h = (cv.height = cv.clientHeight * 2);
        ctx.clearRect(0, 0, w, h);
        const accentColor =
          getComputedStyle(document.documentElement).getPropertyValue("--accent") || "#c9a84c";
        ctx.strokeStyle = accentColor.trim() || "#c9a84c";
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (v && ready) {
          v.analyser.getByteTimeDomainData(buf);
          for (let i = 0; i < buf.length; i++) {
            const x = (i / buf.length) * w;
            const y = (buf[i] / 255) * h;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
        } else {
          ctx.moveTo(0, h / 2);
          ctx.lineTo(w, h / 2);
        }
        ctx.stroke();
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [channels, ready]);

  useEffect(() => {
    return () => {
      Object.values(voices.current).forEach((v) => v.stop());
    };
  }, []);

  const playAll = () => {
    ensure();
    setSolo(null);
    setMuted({});
    setLevels(Object.fromEntries(channels.map((c) => [c.id, 0.7])));
    setTimeout(() => {
      setLevels(Object.fromEntries(channels.map((c) => [c.id, 0])));
    }, 4000);
  };

  return (
    <section id={id} className="relative min-h-screen w-full px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <span className="caption">Sound Studio</span>
        <h2 className="h1 mt-2 text-[var(--white)]">{title}</h2>
        <p className="body mt-2 max-w-md">Drag the faders. Solo a channel. Build the symphony.</p>

        <div className="glass mt-12 rounded-3xl p-6 md:p-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {channels.map((c) => {
              const lvl = levels[c.id] ?? 0;
              const isMuted = !!muted[c.id];
              const isSolo = solo === c.id;
              return (
                <div key={c.id} className="rounded-2xl border border-[var(--border)] bg-black/30 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-data text-[11px] tracking-[0.1em] text-[var(--white)]">{c.name}</div>
                      <div className="font-data text-[8px] tracking-[0.15em] text-[var(--neutral)]">{c.tag}</div>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          ensure();
                          setSolo((s) => (s === c.id ? null : c.id));
                        }}
                        data-cursor="hover"
                        aria-label={`Solo ${c.name}`}
                        className="grid h-6 w-6 place-items-center rounded text-[10px] font-bold"
                        style={{ background: isSolo ? "var(--accent)" : "rgba(255,255,255,0.06)", color: isSolo ? "#000" : "var(--neutral)" }}
                      >
                        S
                      </button>
                      <button
                        onClick={() => {
                          ensure();
                          setMuted((m) => ({ ...m, [c.id]: !m[c.id] }));
                        }}
                        data-cursor="hover"
                        aria-label={`Mute ${c.name}`}
                        className="grid h-6 w-6 place-items-center rounded text-[10px] font-bold"
                        style={{ background: isMuted ? "#b21010" : "rgba(255,255,255,0.06)", color: isMuted ? "#fff" : "var(--neutral)" }}
                      >
                        M
                      </button>
                    </div>
                  </div>

                  {/* waveform */}
                  <canvas
                    ref={(el) => {
                      canvases.current[c.id] = el;
                    }}
                    className="mt-3 h-12 w-full"
                  />

                  {/* fader */}
                  <div className="mt-3 flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={lvl}
                      aria-label={`${c.name} volume`}
                      onChange={(e) => {
                        ensure();
                        setLevels((l) => ({ ...l, [c.id]: parseFloat(e.target.value) }));
                      }}
                      data-cursor="hover"
                      className="velox-fader w-full"
                      style={{ accentColor: accent }}
                    />
                    <span className="font-data w-7 text-right text-[10px] text-[var(--neutral)]">
                      {Math.round(lvl * 100)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* master row */}
          <div className="mt-6 flex flex-col items-center gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:justify-between">
            <div className="flex w-full items-center gap-4 sm:max-w-xs">
              <span className="caption whitespace-nowrap">Master</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={master}
                aria-label="Master volume"
                onChange={(e) => setMaster(parseFloat(e.target.value))}
                data-cursor="hover"
                className="w-full"
                style={{ accentColor: accent }}
              />
            </div>
            <button
              onClick={playAll}
              data-cursor="hover"
              className="accent-bg rounded-full px-8 py-3 text-xs font-semibold tracking-[0.15em] text-[var(--void)]"
            >
              ▶ PLAY ALL
            </button>
          </div>
          {!ready && (
            <p className="font-data mt-4 text-center text-[10px] tracking-[0.15em] text-[var(--neutral)]">
              Move any fader to start the engine. Make sure audio is unmuted in the navbar.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

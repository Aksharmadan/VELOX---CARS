"use client";

// Synthesised engine rev on hover (Web Audio only). Plays only after the user
// has interacted with the page (data-user-interacted set in layout).

let ctx: AudioContext | null = null;

export function playEngineHover(variant: "supercar" | "f1" = "supercar") {
  if (typeof window === "undefined") return;
  if (!document.body.hasAttribute("data-user-interacted")) return;
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const distortion = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = ((Math.PI + 400) * x) / (Math.PI + 400 * Math.abs(x));
    }
    distortion.curve = curve;

    osc.connect(distortion);
    distortion.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sawtooth";

    if (variant === "f1") {
      osc.frequency.setValueAtTime(120, t);
      osc.frequency.exponentialRampToValueAtTime(800, t + 0.22);
      osc.frequency.exponentialRampToValueAtTime(400, t + 0.5);
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.13, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.start(t);
      osc.stop(t + 0.5);
    } else {
      osc.frequency.setValueAtTime(80, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.3);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.6);
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.15, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
      osc.start(t);
      osc.stop(t + 0.8);
    }
  } catch {
    /* ignore */
  }
}

"use client";

/**
 * VELOX audio — ON DEMAND ONLY.
 * There is NO ambient layer, NO autoplay and NO one-shot SFX anywhere on the
 * site. The only sound is produced by the Sound Studio, whose channels create
 * synth "voices" through makeVoice() and stay silent until the user moves a
 * fader or hits Play. Every other historical method is a harmless no-op so
 * existing call-sites keep compiling.
 */

type EngineVoice = {
  gain: GainNode;
  analyser: AnalyserNode;
  stop: () => void;
};

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;

  private ensure(): AudioContext {
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.8;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  get context() {
    return this.ensure();
  }

  /** Create an independently-controllable looping voice for the Sound Studio. */
  makeVoice(profile: {
    freqs: number[];
    type: OscillatorType;
    noise?: boolean;
    noiseFreq?: number;
    wobble?: number;
  }): EngineVoice {
    const ctx = this.ensure();
    const gain = ctx.createGain();
    gain.gain.value = 0; // silent until the user raises a fader
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    gain.connect(analyser);
    analyser.connect(this.master!);

    const nodes: AudioNode[] = [];
    profile.freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = profile.type;
      o.frequency.value = f;
      if (profile.wobble) {
        const lfo = ctx.createOscillator();
        lfo.frequency.value = profile.wobble + i * 0.2;
        const lg = ctx.createGain();
        lg.gain.value = f * 0.03;
        lfo.connect(lg).connect(o.frequency);
        lfo.start();
        nodes.push(lfo);
      }
      const og = ctx.createGain();
      og.gain.value = 0.25 / (i + 1);
      o.connect(og).connect(gain);
      o.start();
      nodes.push(o, og);
    });

    if (profile.noise) {
      const noise = ctx.createBufferSource();
      const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
      noise.buffer = buf;
      noise.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = profile.noiseFreq ?? 1200;
      noise.connect(f).connect(gain);
      noise.start();
      nodes.push(noise, f);
    }

    return {
      gain,
      analyser,
      stop: () => {
        nodes.forEach((n) => {
          try {
            (n as OscillatorNode).stop?.();
          } catch {}
          n.disconnect();
        });
        gain.disconnect();
        analyser.disconnect();
      },
    };
  }

  /* ---- legacy no-ops (kept so old call-sites compile; produce no sound) ---- */
  get muted() {
    return true;
  }
  sfx(_type?: string) {}
  start(_world?: string) {}
  setWorld(_world?: string) {}
  setMuted(_m?: boolean) {}
  toggleMute() {
    return true;
  }
  onMuteChange(_fn?: (m: boolean) => void) {
    return () => {};
  }
}

let engine: AudioEngine | null = null;
export function getAudio(): AudioEngine {
  if (!engine) engine = new AudioEngine();
  return engine;
}
export type { EngineVoice };

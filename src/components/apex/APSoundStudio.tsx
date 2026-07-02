"use client";

import SoundStudio, { type Channel } from "@/components/ui/SoundStudio";

const CHANNELS: Channel[] = [
  { id: "v10", name: "V10 SCREAM", tag: "FERRARI '04 · 19,000", profile: { freqs: [330, 660, 990], type: "sawtooth", wobble: 2.5 } },
  { id: "v8", name: "V8 WAIL", tag: "McLAREN 2012", profile: { freqs: [280, 560, 840], type: "sawtooth", wobble: 1.8 } },
  { id: "hybrid", name: "HYBRID WHINE", tag: "CURRENT ERA", profile: { freqs: [220, 440], type: "sine", wobble: 1, noise: true, noiseFreq: 3000 } },
  { id: "pit", name: "PIT STOP", tag: "AIR GUNS", profile: { freqs: [900], type: "square", noise: true, noiseFreq: 3200 } },
  { id: "start", name: "RACE START", tag: "LIGHTS OUT", profile: { freqs: [200, 400, 600], type: "sawtooth", noise: true, noiseFreq: 1200, wobble: 1.5 } },
  { id: "rain", name: "RAIN RACE", tag: "THROUGH SPRAY", profile: { freqs: [160], type: "sawtooth", noise: true, noiseFreq: 600 } },
  { id: "radio", name: "TEAM RADIO", tag: "BOX BOX BOX", profile: { freqs: [400, 800], type: "square", noise: true, noiseFreq: 1800 } },
  { id: "podium", name: "PODIUM", tag: "CHAMPAGNE", profile: { freqs: [330, 440, 550], type: "triangle", wobble: 0.5 } },
];

export default function APSoundStudio() {
  return <SoundStudio id="ap-sound" title="THE GRID SYMPHONY" channels={CHANNELS} />;
}

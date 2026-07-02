"use client";

import SoundStudio, { type Channel } from "@/components/ui/SoundStudio";

const CHANNELS: Channel[] = [
  { id: "idle", name: "V12 IDLE", tag: "BURBLING", profile: { freqs: [55, 82, 110], type: "triangle", wobble: 0.4, noise: true, noiseFreq: 220 } },
  { id: "revs", name: "V12 REVS", tag: "9,000 RPM", profile: { freqs: [180, 360, 540], type: "sawtooth", wobble: 1.2 } },
  { id: "crackle", name: "EXHAUST CRACKLE", tag: "POPS & BANGS", profile: { freqs: [70], type: "square", noise: true, noiseFreq: 900 } },
  { id: "door", name: "DOOR CLOSE", tag: "VAULT THUD", profile: { freqs: [60, 90], type: "sine" } },
  { id: "squeal", name: "TYRE SQUEAL", tag: "AT THE LIMIT", profile: { freqs: [820, 1240], type: "sawtooth", noise: true, noiseFreq: 2400, wobble: 3 } },
  { id: "accel", name: "ACCELERATION", tag: "0–355 PULL", profile: { freqs: [90, 180, 360], type: "sawtooth", wobble: 0.8 } },
];

export default function SCSoundStudio() {
  return <SoundStudio id="sc-sound" title="THE V12 SYMPHONY" channels={CHANNELS} />;
}

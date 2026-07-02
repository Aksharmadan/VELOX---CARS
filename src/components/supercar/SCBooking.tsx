"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import { SUPERCARS } from "@/data/supercars";
import { IMAGES } from "@/lib/images";

const CITIES = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune", "Kolkata"];
const MODELS = SUPERCARS.slice(0, 3);

const fieldV = { enter: { opacity: 0, y: 24 }, center: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -24 } };

export default function SCBooking() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", city: CITIES[0], model: MODELS[0].id, date: "", message: "" });
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const STEPS = [
    { q: "What's your name?", f: <input autoFocus value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Type here" className="velox-input" /> },
    { q: "Your number?", f: <input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91" inputMode="tel" className="velox-input" /> },
    { q: "Your city?", f: <select value={form.city} onChange={(e) => set("city", e.target.value)} data-cursor="hover" className="velox-input">{CITIES.map((c) => <option key={c} className="bg-[var(--surface)]">{c}</option>)}</select> },
    { q: "Which model calls to you?", f: (
      <div className="flex flex-col gap-3 sm:flex-row">
        {MODELS.map((m) => (
          <button key={m.id} onClick={() => set("model", m.id)} data-cursor="hover" className="flex-1 rounded-xl border p-4 text-left transition-all" style={{ borderColor: form.model === m.id ? "var(--supercar)" : "var(--border)", background: form.model === m.id ? "rgba(201,168,76,0.08)" : "transparent" }}>
            <div className="font-display text-xl text-[var(--white)]">{m.name.replace("VELOX ", "")}</div>
            <div className="font-data mt-1 text-xs" style={{ color: "var(--supercar)" }}>₹{m.priceCr} Cr</div>
          </button>
        ))}
      </div>
    ) },
    { q: "Preferred date?", f: <input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} data-cursor="hover" className="velox-input" /> },
    { q: "Anything we should know?", f: <textarea value={form.message} onChange={(e) => set("message", e.target.value)} rows={3} placeholder="Optional message" className="velox-input resize-none" /> },
  ];

  const submit = () => {
    setDone(true);
    confetti({ particleCount: 140, spread: 75, origin: { y: 0.6 }, colors: ["#C9A84C", "#ffffff"] });
    setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0 }, colors: ["#C9A84C", "#ffffff"] }), 150);
    setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 }, colors: ["#C9A84C", "#ffffff"] }), 250);
  };

  return (
    <section id="sc-booking" className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-24">
      {/* blurred cinematic backdrop */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMAGES.scHero} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "blur(80px) brightness(0.2)", transform: "scale(1.2)" }} />
      <div className="absolute inset-0 bg-[var(--void)]/40" />

      <div className="relative w-full" style={{ maxWidth: "min(600px, 90vw)" }}>
        <div className="rounded-2xl p-8 md:p-12" style={{ background: "rgba(5,5,6,0.9)", backdropFilter: "blur(40px)", border: "1px solid rgba(201,168,76,0.3)" }}>
          {!done ? (
            <>
              <div className="flex items-start justify-between">
                <h2 className="font-display text-[2.5rem] leading-none" style={{ color: "var(--supercar)" }}>REQUEST A TEST DRIVE</h2>
                <span className="font-data text-xs" style={{ color: "var(--supercar)" }}>{String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}</span>
              </div>
              <div className="mt-6 flex gap-1.5">
                {STEPS.map((_, i) => <div key={i} className="h-0.5 flex-1 rounded-full" style={{ background: i <= step ? "var(--supercar)" : "rgba(255,255,255,0.1)" }} />)}
              </div>
              <div className="mt-10 min-h-[180px]">
                <AnimatePresence mode="wait">
                  <motion.div key={step} variants={fieldV} initial="enter" animate="center" exit="exit" transition={{ duration: 0.32 }}>
                    <label className="font-heading block text-[1.5rem] text-[var(--white)]">{STEPS[step].q}</label>
                    <div className="mt-6">{STEPS[step].f}</div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} data-cursor="hover" className="caption disabled:opacity-30">← Back</button>
                {step < STEPS.length - 1 ? (
                  <button onClick={() => setStep((s) => s + 1)} data-cursor="hover" className="grid h-12 w-12 place-items-center rounded-full text-xl" style={{ border: "1px solid var(--supercar)", color: "var(--supercar)" }}>→</button>
                ) : (
                  <button onClick={submit} data-cursor="hover" className="px-8 py-3 text-sm font-semibold tracking-[0.15em]" style={{ background: "var(--supercar)", color: "#050506" }}>REQUEST TEST DRIVE</button>
                )}
              </div>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
              <div className="font-display text-4xl" style={{ color: "var(--supercar)" }}>THANK YOU, {form.name.split(" ")[0]?.toUpperCase() || "DRIVER"}</div>
              <p className="body mt-4">We&apos;ll call you within 24 hours to arrange your {MODELS.find((m) => m.id === form.model)?.name} experience in {form.city}.</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

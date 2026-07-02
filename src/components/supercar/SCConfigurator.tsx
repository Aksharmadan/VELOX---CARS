"use client";

import { useEffect, useMemo, useState } from "react";
import MasterCarViewer from "@/components/three/MasterCarViewer";
import type { PaintFinish } from "@/components/three/FallbackCar";
import { PAINTS, WHEELS, CALIPER_COLORS, INTERIOR_COLORS, SEAT_MATERIALS } from "@/data/supercars";
import { getLenis } from "@/lib/lenis";

const BASE = 12.4;
const FINISHES: { id: PaintFinish; label: string; add: number }[] = [
  { id: "metallic", label: "METALLIC", add: 0 },
  { id: "gloss", label: "GLOSS", add: 0.1 },
  { id: "matte", label: "MATTE", add: 0.3 },
];

export default function SCConfigurator() {
  const [paint, setPaint] = useState(PAINTS[0]);
  const [finish, setFinish] = useState<PaintFinish>("metallic");
  const [wheel, setWheel] = useState(WHEELS[0]);
  const [caliper, setCaliper] = useState(CALIPER_COLORS[0]);
  const [interior, setInterior] = useState(INTERIOR_COLORS[0]);
  const [seat, setSeat] = useState(SEAT_MATERIALS[0]);
  const [carbon, setCarbon] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const price = useMemo(
    () => BASE + paint.priceCr + wheel.priceCr + seat.priceCr + (carbon ? 0.65 : 0) + (FINISHES.find((f) => f.id === finish)?.add ?? 0),
    [paint, wheel, seat, carbon, finish]
  );
  const [shown, setShown] = useState(BASE);
  useEffect(() => {
    let raf = 0;
    const from = shown;
    const t0 = performance.now();
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 500); setShown(from + (price - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [price]);

  const save = () => {
    const p = new URLSearchParams({ paint: paint.id, finish, wheel: wheel.id, caliper: caliper.id, int: interior.id, carbon: carbon ? "1" : "0" });
    navigator.clipboard?.writeText(`${location.origin}${location.pathname}?${p}#sc-configurator`);
    setSavedMsg("Link copied to clipboard");
    setTimeout(() => setSavedMsg(""), 2400);
  };
  const testDrive = () => { const el = document.getElementById("sc-booking"); const l = getLenis(); if (el) l ? l.scrollTo(el) : el.scrollIntoView(); };

  const Swatch = ({ color, active, onClick, label }: { color: string; active: boolean; onClick: () => void; label: string }) => (
    <button onClick={onClick} data-cursor="hover" title={label} aria-label={label} className="grid place-items-center">
      <span className="block h-11 w-11 rounded-full transition-all" style={{ background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.45), ${color} 60%)`, outline: active ? "3px solid var(--supercar)" : "1px solid rgba(255,255,255,0.15)", outlineOffset: 2, transform: active ? "scale(1.12)" : "scale(1)" }} />
    </button>
  );
  const Pill = ({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) => (
    <button onClick={onClick} data-cursor="hover" className="rounded-full px-3.5 py-2 text-xs transition-all" style={{ border: `1px solid ${active ? "var(--supercar)" : "var(--border)"}`, background: active ? "var(--supercar)" : "transparent", color: active ? "#050506" : "var(--neutral)", fontWeight: active ? 600 : 400 }}>{label}</button>
  );
  const Group = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border-b border-[var(--border)] py-5"><h4 className="caption mb-3">{title}</h4>{children}</div>
  );

  return (
    <section id="sc-configurator" className="relative grid min-h-screen w-full grid-cols-1 lg:grid-cols-[55fr_45fr]">
      {/* LEFT — live 3D */}
      <div className="relative h-[48vh] bg-[#070708] lg:h-screen">
        <MasterCarViewer modelPath="/models/supercar.glb" paintColor={paint.hex} paintFinish={finish} world="supercar" enableOrbit showFloor enableFloat={false} cameraPosition={[5, 1.8, 6.5]} />
        <div className="pointer-events-none absolute left-8 top-8">
          <span className="caption">Configurator</span>
          <h3 className="font-display text-4xl tracking-[0.05em] text-[var(--white)]">VELOX ARIA</h3>
          <p className="font-data mt-1 text-[10px] tracking-[0.15em] text-[var(--neutral)]">DRAG TO ROTATE · SCROLL TO ZOOM</p>
        </div>
      </div>

      {/* RIGHT — panel */}
      <div className="relative overflow-y-auto px-7 py-10 hide-scrollbar lg:h-screen" style={{ background: "rgba(12,12,15,0.96)", borderLeft: "1px solid var(--supercar)" }}>
        <div className="mb-2 flex items-center gap-3"><span className="h-px w-8" style={{ background: "var(--supercar)" }} /><span className="caption">Bespoke</span></div>
        <h2 className="font-display text-5xl tracking-[0.04em] text-[var(--white)]">BUILD YOURS</h2>

        <Group title="Exterior Paint">
          <div className="flex flex-wrap gap-3">{PAINTS.map((p) => <Swatch key={p.id} color={p.hex} active={paint.id === p.id} onClick={() => setPaint(p)} label={p.name} />)}</div>
          <p className="font-data mt-3 text-[10px] tracking-[0.15em] text-[var(--neutral)]">{paint.name.toUpperCase()}</p>
        </Group>

        <Group title="Paint Finish">
          <div className="flex gap-2">{FINISHES.map((f) => <Pill key={f.id} active={finish === f.id} label={f.label} onClick={() => setFinish(f.id)} />)}</div>
        </Group>

        <Group title="Wheels"><div className="flex flex-wrap gap-2">{WHEELS.map((w) => <Pill key={w.id} active={wheel.id === w.id} label={w.name} onClick={() => setWheel(w)} />)}</div></Group>
        <Group title="Brake Calipers"><div className="flex flex-wrap gap-3">{CALIPER_COLORS.map((c) => <Swatch key={c.id} color={c.hex} active={caliper.id === c.id} onClick={() => setCaliper(c)} label={c.name} />)}</div></Group>
        <Group title="Interior"><div className="flex flex-wrap gap-3">{INTERIOR_COLORS.map((c) => <Swatch key={c.id} color={c.hex} active={interior.id === c.id} onClick={() => setInterior(c)} label={c.name} />)}</div></Group>
        <Group title="Seat Material"><div className="flex flex-wrap gap-2">{SEAT_MATERIALS.map((s) => <Pill key={s.id} active={seat.id === s.id} label={s.name} onClick={() => setSeat(s)} />)}</div></Group>

        <Group title="Carbon Fiber Trim">
          <button onClick={() => setCarbon((c) => !c)} data-cursor="hover" className="flex w-full items-center justify-between rounded-lg border border-[var(--border)] px-4 py-3">
            <span className="text-sm text-[var(--white)]">Mirror caps · diffuser · splitter</span>
            <span className="relative h-6 w-11 rounded-full transition-colors" style={{ background: carbon ? "var(--supercar)" : "rgba(255,255,255,0.12)" }}><span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all" style={{ left: carbon ? "22px" : "2px" }} /></span>
          </button>
        </Group>

        <div className="mt-6">
          <span className="caption">Total Price</span>
          <div className="font-data text-[2.5rem] leading-none" style={{ color: "var(--supercar)" }}>₹{shown.toFixed(2)} Cr</div>
          <div className="mt-5 flex flex-col gap-3">
            <button onClick={testDrive} data-cursor="hover" className="w-full py-3.5 text-[13px] font-semibold tracking-[0.15em]" style={{ background: "var(--supercar)", color: "#050506" }}>REQUEST TEST DRIVE</button>
            <button onClick={save} data-cursor="hover" className="w-full py-3.5 text-[13px] tracking-[0.15em]" style={{ border: "1px solid var(--supercar)", color: "var(--supercar)" }}>SAVE &amp; SHARE</button>
          </div>
          {savedMsg && <p className="font-data mt-2 text-[10px]" style={{ color: "var(--supercar)" }}>{savedMsg}</p>}
        </div>
      </div>
    </section>
  );
}

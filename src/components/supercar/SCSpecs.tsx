"use client";

import Counter, { useInView } from "@/components/ui/Counter";
import { SUPERCARS } from "@/data/supercars";

const CAR = SUPERCARS[0]; // VELOX ARIA

const STATS = [
  { label: "Top Speed", to: CAR.topSpeed, suffix: " kph", dec: 0 },
  { label: "0–100 km/h", to: CAR.zeroTo100, suffix: " s", dec: 1 },
  { label: "Power", to: CAR.power, suffix: " hp", dec: 0 },
  { label: "Torque", to: CAR.torque, suffix: " Nm", dec: 0 },
  { label: "Weight", to: CAR.weight, suffix: " kg", dec: 0 },
  { label: "Price", to: CAR.priceCr, prefix: "₹", suffix: " Cr", dec: 1 },
];

const SPEC_TABLE: [string, string][][] = [
  [
    ["Engine", CAR.engine],
    ["Layout", CAR.layout],
    ["Redline", `${CAR.redline.toLocaleString("en-IN")} rpm`],
    ["Transmission", CAR.transmission],
    ["Drivetrain", CAR.drivetrain],
  ],
  [
    ["Length", "4,943 mm"],
    ["Width", "2,098 mm"],
    ["Height", "1,136 mm"],
    ["Wheelbase", "2,700 mm"],
    ["Fuel tank", "83 L"],
  ],
  [
    ["Front brakes", "398 mm CCM"],
    ["Rear brakes", "380 mm CCM"],
    ["Front tyres", "265/35 ZR20"],
    ["Rear tyres", "325/30 ZR21"],
    ["Dry weight", `${CAR.weight.toLocaleString("en-IN")} kg`],
  ],
];

// power & torque curve points (rpm-normalised 0..1 -> value 0..1)
const POWER_CURVE = "M0,180 C60,170 120,120 200,80 C260,55 320,30 400,22";
const TORQUE_CURVE = "M0,150 C80,90 140,70 220,68 C300,66 350,95 400,120";

export default function SCSpecs() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <section id="sc-specs" ref={ref} className="relative min-h-screen w-full overflow-hidden px-6 py-24 md:px-12">
      {/* blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black, transparent 80%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <span className="caption">Specifications</span>
        <h2 className="h1 mt-2 text-[var(--white)]">THE NUMBERS</h2>
        <p className="body mt-2 max-w-md">Every figure earned on road and track. {CAR.name}.</p>

        {/* hero counters */}
        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="caption mb-2">{s.label}</div>
              <div className="font-data text-[clamp(2.4rem,6vw,5rem)] leading-none text-[var(--white)]">
                <Counter to={s.to} decimals={s.dec} start={inView} prefix={s.prefix} suffix={s.suffix} />
              </div>
            </div>
          ))}
        </div>

        {/* curves */}
        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2">
          {[
            { title: "Power Curve", path: POWER_CURVE, color: "var(--accent)", peak: `${CAR.power} hp @ 8,500 rpm` },
            { title: "Torque Curve", path: TORQUE_CURVE, color: "#5a8dee", peak: `${CAR.torque} Nm @ 6,750 rpm` },
          ].map((c) => (
            <div key={c.title} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-lg text-[var(--white)]">{c.title}</h3>
                <span className="font-data text-[10px] tracking-[0.15em]" style={{ color: c.color }}>{c.peak}</span>
              </div>
              <svg viewBox="0 0 400 200" className="mt-4 w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id={`g-${c.title}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={c.color} stopOpacity="0.25" />
                    <stop offset="100%" stopColor={c.color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[40, 80, 120, 160].map((y) => (
                  <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.06)" />
                ))}
                <path
                  d={c.path}
                  fill="none"
                  stroke={c.color}
                  strokeWidth="2.5"
                  strokeDasharray="600"
                  strokeDashoffset={inView ? 0 : 600}
                  style={{ transition: "stroke-dashoffset 2s ease 0.3s" }}
                />
              </svg>
            </div>
          ))}
        </div>

        {/* spec sheet */}
        <div className="mt-20 overflow-hidden rounded-2xl border border-[var(--border)]">
          <div className="tex-carbon px-6 py-3">
            <span className="font-data text-xs tracking-[0.25em] text-[var(--white)]">FULL SPECIFICATION</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {SPEC_TABLE.map((col, ci) => (
              <div key={ci} className="border-t border-[var(--border)] md:border-l md:border-t-0">
                {col.map(([k, v], ri) => (
                  <div
                    key={k}
                    className="flex items-center justify-between px-6 py-3.5"
                    style={{ background: ri % 2 ? "rgba(255,255,255,0.02)" : "transparent" }}
                  >
                    <span className="text-sm text-[var(--neutral)]">{k}</span>
                    <span className="font-data text-xs text-[var(--white)]">{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

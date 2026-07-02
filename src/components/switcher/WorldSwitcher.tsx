"use client";

import { useWorld } from "@/context/WorldContext";

function WheelIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.4" fill="currentColor" />
      <path
        d="M12 9.6V3M9.9 13.2 4.4 17M14.1 13.2 19.6 17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
function HelmetIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 13a8 8 0 0 1 15.4-3H11a4 4 0 0 0-4 4v3.5A8 8 0 0 1 4 13Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M11 14h9.5a8 8 0 0 1-1.2 3H11a3 3 0 0 1-3-3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function WorldSwitcher() {
  const { world, switchWorld, transitioning } = useWorld();

  const Pill = ({
    active,
    color,
    label,
    sub,
    icon,
    onClick,
  }: {
    active: boolean;
    color: string;
    label: string;
    sub: string;
    icon: React.ReactNode;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      disabled={transitioning}
      aria-pressed={active}
      data-cursor="hover"
      className="group flex items-center gap-2.5 rounded-full px-4 py-2 text-left transition-all duration-500"
      style={{
        background: active ? "rgba(255,255,255,0.05)" : "transparent",
        border: `1px solid ${active ? color : "rgba(255,255,255,0.08)"}`,
        boxShadow: active ? `0 0 24px ${color}40` : "none",
        opacity: active ? 1 : 0.55,
        transform: active ? "scale(1)" : "scale(0.94)",
        color: active ? color : "var(--neutral)",
      }}
    >
      <span style={{ color }}>{icon}</span>
      <span className="leading-none">
        <span
          className="font-data block text-[11px] tracking-[0.18em]"
          style={{ color: active ? "var(--white)" : "var(--neutral)" }}
        >
          {label}
        </span>
        <span className="font-data block text-[8px] tracking-[0.2em] opacity-60">
          {sub}
        </span>
      </span>
    </button>
  );

  return (
    <div className="flex flex-col gap-1.5">
      <Pill
        active={world === "supercar"}
        color="var(--supercar)"
        label="SUPERCAR"
        sub="ROAD"
        icon={<WheelIcon />}
        onClick={() => switchWorld("supercar")}
      />
      <Pill
        active={world === "apex"}
        color="var(--apex)"
        label="APEX F1"
        sub="RACE"
        icon={<HelmetIcon />}
        onClick={() => switchWorld("apex")}
      />
    </div>
  );
}

"use client";

export default function F1Silhouette({ color = "#e8002d", className = "" }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id={`f1-${color}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {/* body */}
      <path
        d="M10 78 L70 74 C90 60 120 58 150 60 L165 48 C175 44 195 44 205 50 L215 60 C260 58 300 60 330 66 L390 74 L390 84 L10 84 Z"
        fill={`url(#f1-${color})`}
      />
      {/* halo */}
      <path d="M178 50 C185 38 205 38 212 50" stroke={color} strokeWidth="3" fill="none" />
      {/* front wing */}
      <rect x="2" y="80" width="44" height="6" rx="2" fill={color} />
      {/* rear wing */}
      <rect x="356" y="44" width="40" height="6" rx="2" fill={color} />
      <rect x="372" y="44" width="5" height="34" fill={color} />
      {/* wheels */}
      <circle cx="92" cy="90" r="22" fill="#0a0a0c" stroke={color} strokeWidth="2" />
      <circle cx="312" cy="90" r="24" fill="#0a0a0c" stroke={color} strokeWidth="2" />
      <circle cx="92" cy="90" r="9" fill={color} opacity="0.4" />
      <circle cx="312" cy="90" r="10" fill={color} opacity="0.4" />
    </svg>
  );
}

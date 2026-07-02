"use client";

import type { Era } from "@/data/eras";

/** Parametric side-profile F1 silhouette that changes shape per era. */
export default function EraCarSVG({ era, color }: { era: Era; color: string }) {
  // derive proportions from the era descriptors
  const w = era.wingSize; // 0..1 wing presence
  const len = era.length; // ~1.38..1.68
  const bodyH = era.height * 200; // scaled
  const noseY = 78 - era.noseLength * 20; // higher nose later
  const scaleX = 200 + (len - 1.38) * 220; // overall length px

  const bodyTop = 86 - bodyH * 0.4;
  const right = 40 + scaleX;

  // main body path
  const body = `M40,92
    L${60},${noseY}
    C${110},${bodyTop} ${160},${bodyTop} ${200},${bodyTop - 4}
    L${240},${bodyTop - 6}
    C${300},${bodyTop} ${right - 40},88 ${right},90
    L${right},96 L40,96 Z`;

  return (
    <svg viewBox="0 0 360 160" className="w-full" aria-hidden>
      <defs>
        <linearGradient id={`era-${era.year}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* body */}
      <path d={body} fill={`url(#era-${era.year})`} stroke={color} strokeWidth="1" />

      {/* cockpit bump (grows in modern eras) */}
      <ellipse cx={170} cy={bodyTop - 2} rx={26} ry={8 + w * 6} fill={color} opacity="0.85" />

      {/* halo (only 2014+) */}
      {era.year >= "2014" && (
        <path d={`M150,${bodyTop - 6} C165,${bodyTop - 22} 195,${bodyTop - 22} 205,${bodyTop - 6}`} stroke={color} strokeWidth="3" fill="none" />
      )}

      {/* airbox (1990s+) */}
      {(era.year === "1994" || era.year === "2004" || era.year >= "2014") && (
        <path d={`M190,${bodyTop - 4} L196,${bodyTop - 18} L210,${bodyTop - 4} Z`} fill={color} />
      )}

      {/* front wing */}
      {w > 0.05 && <rect x={46} y={92} width={26 + w * 16} height={5} rx={2} fill={color} />}
      {/* rear wing */}
      {w > 0.05 && (
        <g>
          <rect x={right - 18} y={70 - w * 24} width={26} height={4 + w * 4} rx={1} fill={color} />
          <rect x={right - 4} y={70 - w * 24} width={4} height={26 + w * 4} fill={color} />
        </g>
      )}

      {/* wheels */}
      <circle cx={90} cy={100} r={16 + (len - 1.38) * 12} fill="#0a0a0c" stroke={color} strokeWidth="2" />
      <circle cx={right - 30} cy={100} r={18 + (len - 1.38) * 14} fill="#0a0a0c" stroke={color} strokeWidth="2" />
      <circle cx={90} cy={100} r={5} fill={color} opacity="0.5" />
      <circle cx={right - 30} cy={100} r={6} fill={color} opacity="0.5" />
    </svg>
  );
}

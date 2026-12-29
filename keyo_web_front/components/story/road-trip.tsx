"use client";

import * as React from "react";

const blue = "var(--primary)";
const amber = "var(--warning)";
const green = "var(--success)";
const line = "var(--border-strong)";
const ink = "var(--foreground)";
const dim = "var(--subtle-foreground)";
const mono = { fontFamily: "var(--font-mono)", fontSize: 12 };
const big = { fontFamily: "var(--font-display)", fontWeight: 600 };
const move = (x: number, y = 0, extra = ""): React.CSSProperties => ({
  transform: `translate(${x}px, ${y}px) ${extra}`,
  transition: "all 800ms cubic-bezier(0.22, 1, 0.36, 1)",
});

function Car({ color, label }: { color: string; label: string }) {
  return (
    <g>
      <path d="M-32 -12 V-34 Q-32 -40 -26 -40 H12 L30 -24 Q34 -22 34 -18 V-12 Z" fill="var(--background)" stroke={color} strokeWidth="2.5" />
      <circle cx="-17" cy="-10" r="7" fill="var(--background)" stroke={color} strokeWidth="2.5" />
      <circle cx="19" cy="-10" r="7" fill="var(--background)" stroke={color} strokeWidth="2.5" />
      <text y="-48" textAnchor="middle" fill={color} style={mono}>{label}</text>
    </g>
  );
}

// drive: 0..1 share of the trip covered, scrubbed by scroll while pinned
export function RoadTrip({ stage, cancelled, drive }: { stage: number; cancelled: boolean; drive: number }) {
  const x = (i: number) => 46 + i * 72;
  const buffer = stage >= 2 && !cancelled;
  const d = stage >= 2 ? 1 : drive;
  const days = Math.round(d * 5);
  return (
    <svg viewBox="0 30 600 320" className="w-full" role="img" aria-label={`Vehicle timeline, step ${stage + 1} of 4`}>
      <path d="M0 270 H600" stroke={line} strokeWidth="2" />
      <path d="M0 292 H600" stroke={dim} strokeWidth="2" strokeDasharray="16 14" />
      <path d={`M${x(0)} 270 H${x(5)}`} stroke={blue} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - d} style={{ transition: "stroke-dashoffset 150ms linear" }} />
      {[10, 11, 12, 13, 14, 15, 16, 17].map((date, i) => (
        <text key={date} x={x(i)} y="328" textAnchor="middle" fill={d > 0 && i <= days ? blue : dim} style={{ ...big, fontSize: 24 }}>{date}</text>
      ))}
      <g style={{ ...move(x(6) - 36, stage === 2 || (stage === 3 && !cancelled) ? 0 : -40), opacity: stage >= 2 && !cancelled ? 1 : 0 }}>
        <path d="M0 270 V225" stroke={amber} strokeWidth="4" />
        <path d="M0 232 H62" stroke={amber} strokeWidth="6" strokeDasharray="12 6" style={{ transformOrigin: "0px 232px", transform: `rotate(${stage === 3 ? -80 : 0}deg)`, transition: "transform 700ms" }} />
      </g>
      <g style={{ ...move(x(5 * d), 270), transition: "all 150ms linear", opacity: stage === 3 ? 0.25 : 1 }}>
        <Car color={blue} label="KYO-2041" />
      </g>
      <g style={{ ...move(stage === 3 ? x(cancelled ? 6 : 7) : stage === 2 ? x(7) : 700, 270), opacity: stage >= 2 ? 1 : 0 }}>
        <Car color={stage === 3 ? green : dim} label="KYO-2045" />
      </g>
      <text x="300" y="90" textAnchor="middle" fill={ink} style={{ ...big, fontSize: 56 }}>
        {[days ? `NPR ${(days * 4500).toLocaleString("en-US")}` : "Out the gate", days ? `NPR ${(days * 4500).toLocaleString("en-US")}` : "Out the gate", buffer ? "Dec 16 closed" : "No buffer", cancelled ? "Free Dec 16" : "Free Dec 17"][stage]}
      </text>
    </svg>
  );
}

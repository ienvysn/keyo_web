"use client";

import { useState } from "react";
import { Bike } from "lucide-react";
import { useAnimationFrame, useReducedMotion } from "motion/react";

// viewBox x of pickup, return and buffer end
const START = 12;
const RETURN = 300;
const END = 424;
const CURVE = `M ${START} 228 C 120 228, 160 56, ${RETURN} 56`;
const TRIP_MS = 11000;
const HOLD_MS = 1200;

// Height of the route at x. x(t) only increases, so bisect for t.
function routeY(x: number) {
  if (x >= RETURN) return 56;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i++) {
    const t = (lo + hi) / 2;
    const u = 1 - t;
    const bx = u * u * u * START + 3 * u * u * t * 120 + 3 * u * t * t * 160 + t * t * t * RETURN;
    if (bx < x) lo = t;
    else hi = t;
  }
  return 228 - 172 * lo * lo * (3 - 2 * lo);
}

export function RouteVisual() {
  const [x, setX] = useState(START);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduceMotion || focused) return;
    setX((prev) => {
      // past END the bike waits, then loops
      const holdEnd = END + ((END - START) * HOLD_MS) / TRIP_MS;
      const next = prev + (delta * (END - START)) / TRIP_MS;
      return next > holdEnd ? START : next;
    });
  });

  const bikeX = Math.min(x, END);
  const bikeY = routeY(bikeX);
  const inBuffer = bikeX > RETURN;
  const day = inBuffer ? 16 : 10 + Math.round(((bikeX - START) / (RETURN - START)) * 5);
  const status =
    day === 16
      ? "Buffer · free from Dec 17"
      : day === 15
        ? "Return · five days"
        : day === 10
          ? "Pickup"
          : `${day - 10} ${day === 11 ? "day" : "days"} out`;

  return (
    <div className="relative flex min-w-0 flex-col justify-between self-stretch py-2 sm:py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none text-right"
      >
        <span
          className={`font-display tabular block text-[92px] font-semibold leading-[0.85] tracking-tighter transition-colors sm:text-[124px] ${
            inBuffer ? "text-warning/15" : "text-foreground/[0.09]"
          }`}
        >
          {day}
        </span>
        <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-subtle-foreground">
          Dec · {status}
        </span>
      </div>


      <div className="relative -mx-2 my-8">
        <svg
          viewBox="0 0 440 260"
          className="h-auto w-full"
          fill="none"
          aria-hidden="true"
        >
          <clipPath id="route-travelled">
            <rect x="0" y="0" width={bikeX} height="260" />
          </clipPath>
          <clipPath id="route-travelled">
            <rect x="0" y="0" width={bikeX} height="260" />
          </clipPath>
          <path
            d={`${CURVE} H ${END}`}
            className="auth-route-dash"
            stroke="var(--warning)"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d={`${CURVE} H ${END}`}
            clipPath="url(#route-travelled)"
            className="auth-route-dash"
            stroke="var(--primary)"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
          <circle cx="300" cy="56" r="9" stroke="var(--border-strong)" />
          <circle cx="300" cy="56" r="3.5" fill="var(--foreground)" />
          <circle cx="424" cy="56" r="3" stroke="var(--warning)" strokeOpacity="0.7" />
        </svg>

        <span
          aria-hidden="true"
          style={{ left: `${(bikeX / 440) * 100}%`, top: `${(bikeY / 260) * 100}%` }}
          className="pointer-events-none absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/40 bg-background text-primary shadow-[0_0_0_4px_rgba(104,164,236,0.08)]"
        >
          <Bike className="h-4 w-4" strokeWidth={1.75} />
        </span>

        <input
          type="range"
          min={START}
          max={END}
          value={Math.round(bikeX)}
          onChange={(e) => setX(Number(e.target.value))}
          // let go of a drag and the loop resumes; keyboard focus still pauses it
          onPointerUp={(e) => e.currentTarget.blur()}
          onPointerCancel={(e) => e.currentTarget.blur()}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-label="Scrub through the trip"
          aria-valuetext={`Dec ${day}, ${status}`}
          className="absolute inset-y-0 left-[2.7%] w-[93.7%] cursor-ew-resize appearance-none rounded-md bg-transparent focus-visible:outline-1 focus-visible:outline-primary/50 [&::-moz-range-thumb]:h-8 [&::-moz-range-thumb]:w-px [&::-moz-range-thumb]:opacity-0 [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:w-px [&::-webkit-slider-thumb]:appearance-none"
        />
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle-foreground">
        <span>Pickup · Dec 10</span>
        <span>Return · Dec 15</span>
        <span className="text-warning/80">Buffer · Dec 16</span>
      </div>
    </div>
  );
}

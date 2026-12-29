import type { AnimationEventHandler } from "react";

interface CurvedRouteWipeProps {
  onAnimationEnd?: AnimationEventHandler<HTMLDivElement>;
}

export function CurvedRouteWipe({ onAnimationEnd }: CurvedRouteWipeProps) {
  return (
    <div
      aria-hidden="true"
      onAnimationEnd={onAnimationEnd}
      className="curved-wipe pointer-events-none fixed inset-x-0 top-0 z-50 h-[110vh]"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <path
          d="M0 0 L1440 0 L1440 620 C 1080 760, 360 760, 0 620 Z"
          fill="var(--surface)"
        />
        <path
          d="M0 620 C 360 760, 1080 760, 1440 620"
          stroke="var(--primary)"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeDasharray="12 20"
        />
      </svg>
    </div>
  );
}

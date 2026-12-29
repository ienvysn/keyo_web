"use client";

import * as React from "react";
import { RoadTrip } from "@/components/story/road-trip";
import { scheduleBeats } from "@/lib/story-data";
import { cn } from "@/lib/utils";

interface ScheduleBoardProps {
  activeBeat: number;
  onSelectBeat: (index: number) => void;
  cancelled: boolean;
  onToggleCancelled: () => void;
  drive: number;
}

export function ScheduleBoard({
  activeBeat,
  onSelectBeat,
  cancelled,
  onToggleCancelled,
  drive,
}: ScheduleBoardProps) {
  const beat = scheduleBeats[activeBeat];

  return (
    <div className="grid min-w-0 items-center gap-10 lg:grid-cols-12">
      {/* Left: story beat — fixed height prevents layout shift between stages */}
      <div className="flex min-w-0 flex-col justify-center lg:min-h-[440px] lg:col-span-5">
        <div data-gsap-beat>
          <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-foreground sm:text-5xl">
            {beat.title}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            {beat.body}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-lg border border-primary/25 bg-primary/10 px-3 py-1.5 font-mono text-xs text-primary">
              {beat.reference}
            </span>
          </div>
        </div>

        {/* Clickable route beats */}
        <div
          className="mt-10 flex items-center gap-2"
          role="tablist"
          aria-label="Schedule steps"
        >
          {scheduleBeats.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === activeBeat}
              aria-label={item.eyebrow}
              onClick={() => onSelectBeat(index)}
              className="group flex flex-1 flex-col gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <span
                className={cn(
                  "h-0.5 w-full rounded-full transition-colors duration-300",
                  index <= activeBeat ? "bg-primary" : "bg-border-strong"
                )}
              />
              <span
                className={cn(
                  "font-mono text-[10px] transition-colors",
                  index === activeBeat
                    ? "text-foreground"
                    : "text-subtle-foreground group-hover:text-muted-foreground"
                )}
              >
                {item.eyebrow.split(" · ")[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right: the trip as a road */}
      <div className="min-w-0 lg:col-span-7">
        <RoadTrip stage={activeBeat} cancelled={cancelled} drive={drive} />
        <button
          type="button"
          onClick={onToggleCancelled}
          aria-pressed={cancelled}
          className={cn(
            "mx-auto mt-4 block rounded-lg border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
            cancelled
              ? "border-danger-border bg-danger-surface text-danger"
              : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
          )}
        >
          {cancelled ? "CANCELLED · NO BUFFER" : "TOGGLE CANCEL"}
        </button>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { ChevronDown, Layers, XCircle } from "lucide-react";
import { groupLegs, sampleSchedule } from "@/lib/story-data";
import { cn } from "@/lib/utils";

const weekdays = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu"];

export function DayStrip() {
  const [selected, setSelected] = React.useState(5);
  const [groupOpen, setGroupOpen] = React.useState(false);
  const [cancelled, setCancelled] = React.useState(false);

  const active = sampleSchedule[selected];
  const isBuffer = active.state === "buffer" && !cancelled;

  return (
    <div className="road-reveal rounded-2xl border border-border bg-surface/90 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary/40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <div>
            <p className="font-display text-base font-semibold tracking-tight text-foreground">
              Schedule board
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-subtle-foreground">
              Synthetic sample
            </p>
          </div>
        </div>
        <span className="rounded border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Dec 10 – 17
        </span>
      </div>

      {/* Group reference row */}
      <div className="border-b border-border px-5 py-3">
        <button
          type="button"
          onClick={() => setGroupOpen((v) => !v)}
          aria-expanded={groupOpen}
          className="flex w-full items-center justify-between gap-3 rounded-lg text-left transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <Layers className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="font-mono text-xs text-primary">GRP-0088</span>
            <span className="truncate text-xs text-muted-foreground">
              Himalayan Heights airport run · 2 vehicles
            </span>
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-subtle-foreground transition-transform duration-300",
              groupOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
            groupOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {groupLegs.map((leg) => (
                <div
                  key={leg.reference}
                  className="rounded-lg border border-border bg-surface-elevated px-3 py-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-foreground">
                      {leg.plate}
                    </span>
                    <span className="font-mono text-[10px] text-primary">
                      {leg.reference}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {leg.vehicle} · {leg.usage}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-subtle-foreground">
              One named Group Reference for the customer; each vehicle stays its own Trip
              record with an individual Booking Reference.
            </p>
          </div>
        </div>
      </div>

      {/* Day rail */}
      <div className="relative px-5 pb-5 pt-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 right-10 top-[58px] border-t border-dashed border-primary/25"
        />
        <div
          role="tablist"
          aria-label="Sample schedule days"
          className="relative grid grid-cols-4 gap-2 sm:grid-cols-8"
        >
          {sampleSchedule.map((day, index) => {
            const isSelected = index === selected;
            const isBufferDay = day.state === "buffer" && !cancelled;
            const isFree = day.state === "free" || (cancelled && day.state === "buffer");
            return (
              <button
                key={day.date}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelected(index)}
                className={cn(
                  "group flex flex-col items-center rounded-xl border px-1.5 py-2.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                  isSelected
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-surface-elevated/70 text-muted-foreground hover:border-border-strong hover:text-foreground",
                  isBufferDay && "border-dashed border-warning/50",
                  isFree && !isSelected && "border-primary/25"
                )}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-subtle-foreground">
                  {weekdays[index]}
                </span>
                <span className="tabular font-display mt-1 text-2xl font-semibold leading-none">
                  {day.day}
                </span>
                <span
                  className={cn(
                    "mt-2 h-1.5 w-1.5 rounded-full transition-colors",
                    isBufferDay
                      ? "bg-warning"
                      : isFree
                        ? "bg-primary"
                        : day.state === "return"
                          ? "bg-foreground"
                          : "bg-primary/60"
                  )}
                />
                <span className="mt-1.5 text-[10px] leading-tight text-subtle-foreground">
                  {isBufferDay
                    ? "Buffer"
                    : cancelled && day.state === "buffer"
                      ? "Released"
                      : day.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected day detail */}
        <div className="mt-5 rounded-xl border border-border bg-surface-elevated/60 px-4 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-lg font-semibold text-foreground">
                {active.date}
              </span>
              <span
                className={cn(
                  "rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                  isBuffer
                    ? "border-warning/30 bg-warning-surface text-warning"
                    : "border-primary/25 bg-primary/10 text-primary"
                )}
              >
                {isBuffer ? "DASHED BUFFER" : active.label}
              </span>
            </div>
            <span className="font-mono text-[10px] text-subtle-foreground">
              {isBuffer ? "NO BOOKING" : "KYO-2041"}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {cancelled && active.state === "buffer"
              ? "Trip cancelled — the buffer is gone and BA 1 PA 4820 is free from Dec 16, not Dec 17."
              : active.detail}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-subtle-foreground">
            Tap a day to inspect the rule behind it.
          </p>
          <button
            type="button"
            onClick={() => setCancelled((v) => !v)}
            aria-pressed={cancelled}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
              cancelled
                ? "border-danger-border bg-danger-surface text-danger"
                : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {cancelled ? "Trip cancelled · buffer freed" : "Preview cancellation"}
          </button>
        </div>
      </div>
    </div>
  );
}

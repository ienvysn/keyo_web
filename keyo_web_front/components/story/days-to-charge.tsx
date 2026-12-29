"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { returnExample } from "@/lib/story-data";
import { cn } from "@/lib/utils";

const { scheduledDays, lockedRate, reference } = returnExample;
const npr = (n: number) => `NPR ${n.toLocaleString("en-US")}`;
const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60";

function useReturn() {
  const [days, set] = React.useState(scheduledDays);
  const [reason, setReason] = React.useState("");
  const [paid, setPaid] = React.useState(false);
  const changed = days !== scheduledDays;
  return {
    days,
    setDays: (n: number) => {
      set(Math.min(60, Math.max(1, n)));
      setPaid(false);
    },
    reason,
    setReason,
    paid,
    pay: () => setPaid(true),
    changed,
    blocked: changed && !reason.trim(),
    total: days * lockedRate,
  };
}
type Return = ReturnType<typeof useReturn>;

function Stepper({ r, className }: { r: Return; className?: string }) {
  const btn = cn("flex h-9 w-9 items-center justify-center rounded-full border border-current/30 hover:bg-current/10", focus);
  return (
    <span className={cn("inline-flex items-center gap-3 align-middle", className)}>
      <button type="button" className={btn} aria-label="One day less" onClick={() => r.setDays(r.days - 1)}>
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="tabular min-w-[2ch] text-center" aria-live="polite">{r.days}</span>
      <button type="button" className={btn} aria-label="One day more" onClick={() => r.setDays(r.days + 1)}>
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </span>
  );
}

function Reason({ r, className }: { r: Return; className?: string }) {
  if (!r.changed) return null;
  return (
    <input
      aria-label="Reason for changing days (required)"
      placeholder="Reason for change (required)"
      value={r.reason}
      onChange={(e) => r.setReason(e.target.value)}
      className={cn("w-full border-b border-dashed border-current/50 bg-transparent py-2 text-sm placeholder:text-current/60", focus, className)}
    />
  );
}

function Pay({ r, className }: { r: Return; className?: string }) {
  return (
    <button
      type="button"
      disabled={r.blocked || r.paid}
      onClick={r.pay}
      className={cn("rounded-lg px-5 py-2.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40", focus, className)}
    >
      {r.paid ? "Paid" : "Mark paid"}
    </button>
  );
}

export function DaysToCharge() {
  const r = useReturn();
  return (
    <div className="mx-auto max-w-4xl text-center">
      <h2 className="font-mono text-xs text-muted-foreground">{reference} is back at the counter</h2>
      <p className="mt-6 font-display text-4xl font-semibold leading-[1.6] sm:text-6xl">
        Charge <Stepper r={r} className="text-primary" /> days at {npr(lockedRate)}.
        <br />
        That’s <span className="tabular text-primary">{npr(r.total)}</span>.
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        {r.changed ? `Booked for ${scheduledDays}. Tell us why it changed.` : "Exactly as booked. Payment comes after the trip is completed."}
      </p>
      <Reason r={r} className="mx-auto mt-4 max-w-sm text-center" />
      <Pay r={r} className="mt-8 bg-primary text-primary-foreground" />
    </div>
  );
}

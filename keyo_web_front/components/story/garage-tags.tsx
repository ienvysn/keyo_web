"use client";

import * as React from "react";
import { renewalAlerts } from "@/lib/story-data";
import { cn } from "@/lib/utils";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60";
const rules = {
  INSURANCE: "Raised 7 days before the due date. Clears when an Admin updates the date.",
  BLUEBOOK: "Raised 7 days before the due date. Clears when an Admin updates the date.",
  MAINTENANCE: "Dates are blocked while the vehicle is in the garage. Staff tap Mark as back to clear it.",
};
type Alert = (typeof renewalAlerts)[number] & { source: keyof typeof rules };
const alerts = renewalAlerts as Alert[];
function useBack() {
  const [back, setBack] = React.useState(false);
  return {
    back,
    toggle: () => setBack((v) => !v),
    open: (a: Alert) => !(back && a.source === "MAINTENANCE"),
  };
}

function MarkBack({ back, toggle }: { back: boolean; toggle: () => void }) {
  return (
    <button type="button" onClick={toggle} className={cn("rounded-lg border border-current/40 px-3 py-1.5 text-xs font-medium hover:bg-current/10", focus)}>
      {back ? "Undo" : "Mark as back"}
    </button>
  );
}

function Heading({ title, body }: { title: string; body: string }) {
  return (
    <div className="max-w-xl">
      <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl">{title}</h2>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">{body}</p>
    </div>
  );
}

export function GarageTags() {
  const { back, toggle, open } = useBack();
  const tilt = ["-rotate-3", "rotate-2", "-rotate-1"];
  return (
    <div className="space-y-10">
      <Heading title="Nothing left in the notebook." body="Each job hangs where the whole counter can see it, until it is actually done." />
      <ul className="grid gap-8 md:grid-cols-3">
        {alerts.map((a, i) => (
          <li key={a.source} className={cn("tag-swing flex flex-col items-center", tilt[i])} style={{ animationDelay: `${i * -1.3}s` }}>
            <span className="h-3 w-3 rounded-full bg-border-strong" aria-hidden="true" />
            <span className="h-8 w-px bg-border-strong" aria-hidden="true" />
            <div className="relative w-full flex-1 bg-surface-elevated p-5 pt-8 text-foreground [clip-path:polygon(18%_0,82%_0,100%_12%,100%_100%,0_100%,0_12%)]">
              <span className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-background" aria-hidden="true" />
              <p className="font-mono text-[10px] text-primary">{a.source}</p>
              <p className="font-display mt-2 text-2xl font-bold">{a.vehicle}</p>
              <p className="mt-1 font-mono text-xs">{open(a) ? `${a.stage} · ${a.due}` : "DONE"}</p>
              <p className="mt-4 border-t border-dashed border-current/40 pt-3 text-xs leading-relaxed text-muted-foreground">{rules[a.source]}</p>
              {a.source === "MAINTENANCE" ? <div className="mt-4"><MarkBack back={back} toggle={toggle} /></div> : null}
              {!open(a) ? <span className="road-reveal font-display absolute right-4 top-10 rounded border-4 border-success px-2 text-xl font-bold text-success">BACK</span> : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

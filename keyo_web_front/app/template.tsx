"use client";

import * as React from "react";
import { CurvedRouteWipe } from "@/components/layout/curved-route-wipe";

export default function Template({ children }: { children: React.ReactNode }) {
  const [wipeFinished, setWipeFinished] = React.useState(false);

  React.useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frame = requestAnimationFrame(() => setWipeFinished(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      {!wipeFinished && (
        <CurvedRouteWipe onAnimationEnd={() => setWipeFinished(true)} />
      )}
      {wipeFinished && children}
    </>
  );
}

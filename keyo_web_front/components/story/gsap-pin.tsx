"use client";

import * as React from "react";
import { CurvedDivider } from "@/components/story/curved-divider";
import { ScheduleBoard } from "@/components/story/schedule-board";

export function GsapPin() {
  const outerRef = React.useRef<HTMLElement>(null);
  const pinRef = React.useRef<HTMLDivElement>(null);
  const wipeRef = React.useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = React.useState(0);
  const [cancelled, setCancelled] = React.useState(false);
  // null when not pinned: the drive then follows the selected step.
  const [scrollDrive, setScrollDrive] = React.useState<number | null>(null);

  React.useEffect(() => {
    let disposed = false;
    let revert = () => {};

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || !outerRef.current || !pinRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const ctx = gsap.context(() => {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: outerRef.current,
                start: "top top",
                end: "+=150%",
                pin: pinRef.current,
                scrub: 0.6,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: ({ progress: p }) => {
                  // Short drive (about two wheel ticks), then the later steps.
                  setScrollDrive(Math.min(1, Math.max(0, (p - 0.1) / 0.2)));
                  setActiveBeat(p < 0.1 ? 0 : p < 0.45 ? 1 : p < 0.72 ? 2 : 3);
                },
              },
            });

            if (wipeRef.current) {
              tl.fromTo(
                wipeRef.current,
                { scaleX: 0 },
                { scaleX: 1, ease: "none", duration: 1 },
                0
              );
            }
          }, outerRef);

          return () => {
            ctx.revert();
            setScrollDrive(null);
          };
        }
      );

      revert = () => mm.revert();
    })();

    return () => {
      disposed = true;
      revert();
    };
  }, []);

  // Curved clip wipe when a beat changes (decoupled from scroll scrub).
  React.useEffect(() => {
    const el = pinRef.current?.querySelector("[data-gsap-beat]");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let tween: { kill: () => void } | undefined;
    (async () => {
      const { default: gsap } = await import("gsap");
      tween = gsap.fromTo(
        el,
        {
          clipPath: "inset(0% 0% 26% 0% round 0 0 36px 36px)",
          y: 16,
          opacity: 0.45,
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 0 0 0 0)",
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
        }
      );
    })();
    return () => tween?.kill();
  }, [activeBeat]);

  return (
    <section ref={outerRef} id="schedule" aria-label="How the schedule works" className="relative">
      <div ref={pinRef} className="flex min-h-screen flex-col justify-center py-10">
        <div className="relative mx-auto w-full max-w-6xl px-6">
          <div className="relative">
            <ScheduleBoard
              activeBeat={activeBeat}
              drive={scrollDrive ?? (activeBeat ? 1 : 0)}
              onSelectBeat={setActiveBeat}
              cancelled={cancelled}
              onToggleCancelled={() => setCancelled((v) => !v)}
            />
          </div>

          <div className="relative mt-8 hidden h-px w-full bg-border lg:block">
            <div
              ref={wipeRef}
              className="absolute inset-y-0 left-0 w-full origin-left bg-primary"
            />
          </div>
        </div>
        <CurvedDivider />
      </div>
    </section>
  );
}

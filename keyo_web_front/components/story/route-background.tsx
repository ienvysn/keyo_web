"use client";

import * as React from "react";

/**
 * Low-contrast route lines that drift slowly behind the landing page.
 * One rAF loop, DPR capped at 2, paused when hidden or offscreen, and
 * disabled entirely for reduced motion and small viewports.
 */
export function RouteBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 767px)");
    if (reduced.matches || small.matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let offset = 0;
    let visible = true;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      offset = (offset + dt * 14) % 36;

      ctx.clearRect(0, 0, width, height);

      // Two quiet lane guides bending gently down the page.
      ctx.strokeStyle = "rgba(104, 164, 236, 0.075)";
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      for (const shift of [-120, 120]) {
        ctx.beginPath();
        for (let y = 0; y <= height; y += 24) {
          const x =
            width * 0.5 +
            shift +
            Math.sin((y + offset * 2) / 320) * 46;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Drifting dashed centre lane.
      ctx.strokeStyle = "rgba(104, 164, 236, 0.16)";
      ctx.lineWidth = 1.25;
      ctx.setLineDash([12, 24]);
      ctx.lineDashOffset = -offset;
      ctx.beginPath();
      for (let y = 0; y <= height; y += 24) {
        const x = width * 0.5 + Math.sin((y + offset * 2) / 320) * 46;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (visible && !document.hidden) {
        raf = requestAnimationFrame(draw);
      }
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-80"
    />
  );
}

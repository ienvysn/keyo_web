"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { KeyoLogo } from "@/components/brand/keyo-logo";

interface AuthShellProps {
  children: React.ReactNode;
  heading: string;
}

/*
 * Yard gate: the barrier lifts part way as fields are filled. It opens and the
 * car drives out only once a form inside renders [data-passed] after submit.
 */
export function AuthShell({ children, heading }: AuthShellProps) {
  const [filled, setFilled] = React.useState(0);

  const onInput = (event: React.FormEvent<HTMLElement>) => {
    const inputs = [
      ...event.currentTarget.querySelectorAll<HTMLInputElement>(
        "input:not([type=checkbox])"
      ),
    ];
    setFilled(inputs.filter((input) => input.value).length / inputs.length);
  };

  return (
    <div className="group flex min-h-screen flex-col bg-background">
      <div className="flex items-center justify-between px-6 py-5 sm:px-10">
        <KeyoLogo href="/" size="md" />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to home
        </Link>
      </div>

      <main
        onInput={onInput}
        className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 pb-14 pt-4 lg:grid-cols-2"
      >
        <div className="hidden text-center lg:block">
          <h1 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-foreground sm:text-5xl">
            <span className="group-has-[[data-passed]]:hidden">{heading}</span>
            <span className="hidden group-has-[[data-passed]]:inline">
              Gate’s open.
            </span>
          </h1>
          <svg viewBox="0 0 420 240" className="mt-8 w-full" aria-hidden="true">
            <path d="M0 210 H420" stroke="var(--border-strong)" strokeWidth="2" />
            <rect x="70" y="130" width="24" height="80" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
            <path
              d="M82 142 H350"
              strokeWidth="12"
              strokeDasharray="28 12"
              className="stroke-warning transition-all duration-500 group-has-[[data-passed]]:stroke-success group-has-[[data-passed]]:!transform-[rotate(-80deg)]"
              style={{ transformOrigin: "82px 142px", transform: `rotate(${-35 * filled}deg)` }}
            />
            <circle cx="82" cy="142" r="10" fill="var(--foreground)" />
            {/* delay lets the barrier clear before the car moves */}
            <g
              fill="var(--background)"
              stroke="var(--primary)"
              strokeWidth="3"
              className="transition-transform ease-in group-has-[[data-passed]]:translate-x-[320px] group-has-[[data-passed]]:delay-500 group-has-[[data-passed]]:duration-[1200ms]"
            >
              <path d="M120 196 V170 H170 L192 186 V196 Z" />
              <circle cx="136" cy="199" r="10" />
              <circle cx="174" cy="199" r="10" />
            </g>
          </svg>
        </div>

        <div className="mx-auto w-full max-w-[420px]">{children}</div>
      </main>
    </div>
  );
}

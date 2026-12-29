import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KeyoLogo } from "@/components/brand/keyo-logo";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { CurvedDivider } from "@/components/story/curved-divider";
import { DaysToCharge } from "@/components/story/days-to-charge";
import { GarageTags } from "@/components/story/garage-tags";
import { GsapPin } from "@/components/story/gsap-pin";
import { RouteBackground } from "@/components/story/route-background";
import { RouteVisual } from "@/components/story/route-visual";

export function LandingContent() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground">
      <RouteBackground />
      <SiteHeader />

      <main className="flex-1">
        {/* Hero — pickup */}
        <section className="mx-auto max-w-6xl px-6 pb-12 pt-14 sm:pt-20 lg:pb-16 lg:pt-24">
          <div className="grid min-w-0 items-center gap-12 lg:grid-cols-[7fr_5fr]">
            <div className="road-reveal min-w-0">

              <h1 className="font-display text-5xl font-semibold leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-[76px]">
                Your fleet,
                <br />
                simplified.
                <span className="mt-2 block text-2xl font-medium leading-tight text-muted-foreground sm:text-3xl lg:text-[34px]">
                  Every trip, under control.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground">
                From the moment a key leaves the counter to the day it comes back:
                one schedule that prevents double bookings, holds the buffer day,
                and remembers every renewal.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/register" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">
                    Open your fleet
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href="/login" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Sign in to workspace
                  </Button>
                </Link>
              </div>

            </div>

            <RouteVisual />
          </div>
        </section>

        <CurvedDivider />

        {/* Pinned scrollytelling — the booking lifecycle */}
        <GsapPin />

        <CurvedDivider flip />

        {/* On the road — maintenance & renewals */}
        <section id="road" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <GarageTags />
          </div>
        </section>

        {/* Return & payment — interactive */}
        <section id="return" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <DaysToCharge />
          </div>
        </section>

        {/* Close */}
        <section className="border-t border-border bg-surface/35 py-20 sm:py-24">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
            <div>
              <KeyoLogo size="lg" showMark={false} />
              <h2 className="font-display mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Put your fleet on one route.
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Public signup creates your business and its Admin account. Staff
                accounts are added inside Keyo.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/register">
                <Button size="lg">
                  Create business account
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <KeyoLogo href="/" showMark={false} />
          <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
            <Link href="/login" className="hover:text-foreground">
              Sign in
            </Link>
            <Link href="/register" className="hover:text-foreground">
              Register
            </Link>
            <Link href="/forget-password" className="hover:text-foreground">
              Forgot password
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

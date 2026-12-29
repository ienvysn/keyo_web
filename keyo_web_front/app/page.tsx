import type { Metadata } from "next";
import { LandingContent } from "@/components/story/landing-content";

export const metadata: Metadata = {
  title: "Keyo — Fleet management, simplified",
  description:
    "Manage vehicles, prevent double bookings, track trips and maintenance, and keep your fleet schedule under control.",
};

export default function HomePage() {
  return <LandingContent />;
}

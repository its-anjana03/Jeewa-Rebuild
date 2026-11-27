import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { CinemaHero } from "@/components/cinema/cinema-hero";
import { JourneyScroll } from "@/components/cinema/journey-scroll";

export const metadata: Metadata = { title: "Concept 3 · Cinema | Jeewa Education" };

export default function Page() {
  return (
    <>
      <SiteHeader tone="dark" />
      <main>
        <CinemaHero />
        <JourneyScroll />
      </main>
    </>
  );
}

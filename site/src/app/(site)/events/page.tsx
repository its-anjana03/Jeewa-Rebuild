import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { EventsList } from "@/components/events/events-list";
import { eventsPage } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events",
  description: "Open days, roadshows and briefings from Jeewa Education in Sri Lanka and online. Meet university representatives and register for free.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Events"
        intro="Open days, roadshows and briefings where you can meet university representatives and Jeewa counsellors in person or online."
        image={eventsPage.heroImage}
        imageAlt="Students at a Jeewa Education event"
        crumbs={[{ label: "Events" }]}
      >
        <Link href="/events/australian-education-roadshow" className="font-display inline-flex h-14 items-center gap-1.5 rounded-full bg-white px-7 text-[16.5px] font-bold text-jeewa-900 hover:bg-jeewa-100">
          Australian Education Roadshow <ArrowUpRight className="size-4" />
        </Link>
      </PageHero>
      <section className="bg-white py-20 sm:py-24" aria-label="Event listings">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <EventsList />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

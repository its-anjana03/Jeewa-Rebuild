import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { PageSkeleton } from "@/components/page-skeleton";
import { EnquiryForm } from "@/components/enquiry-form";
import { EventCard } from "@/components/events/events-list";
import { contentDate, eventsPage, getEvent, splitEvents } from "@/lib/data";

/* The Australian Education Roadshow has its own page at /events/australian-education-roadshow. */
export function generateStaticParams() {
  return eventsPage.list.filter((e) => e.slug !== "australian-education-roadshow").map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const e = getEvent((await params).slug);
  if (!e) return {};
  return {
    title: e.title,
    description: e.excerpt || `${e.title}: ${e.dayLabel}, ${e.location.trim()}. Register free with Jeewa Education.`,
    alternates: { canonical: `/events/${e.slug}` },
    openGraph: { images: e.image ? [e.image] : undefined },
  };
}

export default function EventPage({ params }: PageProps<"/events/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <EventDetail params={params} />
    </Suspense>
  );
}

async function EventDetail({ params }: { params: PageProps<"/events/[slug]">["params"] }) {
  const e = getEvent((await params).slug);
  if (!e) notFound();
  const ended = Date.parse(e.endsAt) < contentDate;
  const time = e.dateLabel.split("@")[1]?.trim();
  const more = splitEvents(contentDate).upcoming.filter((x) => x.slug !== e.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    startDate: e.startsAt,
    endDate: e.endsAt,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: /online|virtual/i.test(e.title + e.location) ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: e.location.trim(), address: e.location.trim() },
    image: e.image ? [`https://www.jeewaeducation.lk${e.image}`] : undefined,
    description: e.excerpt || undefined,
    organizer: { "@type": "EducationalOrganization", name: "Jeewa Education", url: "https://www.jeewaeducation.lk" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title={e.heroTitle} intro={e.excerpt || undefined} crumbs={[{ label: "Events", href: "/events" }, { label: e.title }]}>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[16px] text-white/90">
          <li className="inline-flex items-center gap-2">
            <CalendarDays className="size-5" aria-hidden /> {e.dayLabel}
          </li>
          {time && time !== "12:00 am" && (
            <li className="inline-flex items-center gap-2">
              <Clock className="size-5" aria-hidden /> {time}
            </li>
          )}
          <li className="inline-flex items-center gap-2">
            <MapPin className="size-5" aria-hidden /> {e.location.trim()}
          </li>
        </ul>
      </PageHero>

      <section className="bg-white py-16 sm:py-24" aria-label="Event details">
        <div className="mx-auto grid max-w-[1360px] items-start gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            {e.image && (
              <div className="relative overflow-hidden rounded-[28px] bg-jeewa-50 ring-1 ring-line">
                <Image src={e.image} alt={e.title} width={900} height={900} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full" />
              </div>
            )}
            {e.paragraphs.length > 0 && (
              <div className="mt-8 grid max-w-[64ch] gap-4 text-[17px] leading-relaxed text-ink-soft">
                {e.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-28">
            {ended ? (
              <div className="rounded-[24px] bg-jeewa-50 p-8 ring-1 ring-line">
                <h2 className="font-display text-[26px] font-extrabold tracking-tight text-jeewa-900">This event has ended</h2>
                <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">Book a free consultation and a counsellor will tell you about the next open day or roadshow.</p>
                <Link href="/online-consultancy" className="font-display mt-6 inline-flex h-13 items-center rounded-full bg-logo-red px-6 py-3.5 font-bold text-white hover:bg-logo-red-deep">
                  Book a free consultation
                </Link>
              </div>
            ) : (
              <>
                <h2 className="font-display mb-5 text-[30px] font-extrabold tracking-tight text-jeewa-900 sm:text-[36px]">Register for this event</h2>
                <EnquiryForm
                  hidden={{ event: e.title }}
                  submitLabel="Register"
                  fields={[
                    { kind: "text", name: "name", label: "Your name", required: true, autoComplete: "name" },
                    { kind: "phone", name: "phone", label: "Mobile number", required: true },
                    { kind: "text", name: "email", label: "Email (optional)", type: "email", autoComplete: "email", wide: true },
                    { kind: "choice", name: "level", label: "Study level", options: ["Undergraduate", "Postgraduate", "Other"] },
                  ]}
                />
              </>
            )}
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="bg-jeewa-50 py-16 sm:py-24" aria-labelledby="more-h">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
            <h2 id="more-h" className="font-display text-[30px] font-extrabold tracking-tight text-jeewa-900 sm:text-[40px]">
              More upcoming events
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((m) => (
                <li key={m.slug}>
                  <EventCard e={m} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

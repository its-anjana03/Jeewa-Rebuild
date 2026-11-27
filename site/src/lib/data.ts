/**
 * Typed access to the page data generated from the live site by tools/build-site-data.py.
 * Edit the JSON in src/content/generated/ (or re-run the script) to change page content.
 */
import destinationsJson from "@/content/generated/destinations.json";
import destinationsOverviewJson from "@/content/generated/destinations-overview.json";
import servicesJson from "@/content/generated/services.json";
import ieltsJson from "@/content/generated/ielts.json";
import scholarshipsJson from "@/content/generated/scholarships.json";
import onshoreJson from "@/content/generated/onshore.json";
import eventsJson from "@/content/generated/events.json";
import aerJson from "@/content/generated/aer.json";
import aboutJson from "@/content/generated/about.json";
import contactJson from "@/content/generated/contact.json";

export type Institute = { name: string; provider: string; href: string; image: string | null };
export type DestinationPage = {
  slug: string;
  name: string;
  heroTitle: string;
  heroImage: string | null;
  heroAlt: string;
  aboutSubtitle: string;
  overview: { title: string; body: string; cards: { title: string; body: string; icon?: string | null; href?: string | null }[] };
  facts: { label: string; value: string }[];
  requirements: { category: string; items: { title: string; detail: string }[] }[];
  scholarshipsBody: string;
  institutes: Institute[];
};

export const destinationPages = destinationsJson as { aboutBody: string; list: DestinationPage[] };
export const destinationsOverview = destinationsOverviewJson;
export const servicesPage = servicesJson as typeof servicesJson & { awards: Record<string, string> };
export const ieltsPage = ieltsJson;
export const scholarshipsPage = scholarshipsJson;
export const onshorePage = onshoreJson;
export const aerPage = aerJson;
export const aboutPage = aboutJson;
export const contactPage = contactJson as typeof contactJson & { maps: Record<string, string> };

export type EventItem = {
  slug: string;
  title: string;
  heroTitle: string;
  heroImage: string | null;
  heroAlt: string;
  image: string | null;
  weekday: string;
  day: string;
  monthLabel: string;
  dayLabel: string;
  dateLabel: string;
  location: string;
  excerpt: string;
  startsAt: string;
  endsAt: string;
  paragraphs: string[];
};
export const eventsPage = eventsJson as { heroImage: string | null; list: EventItem[] };

/**
 * Date the event content was last refreshed from the live site. The server splits upcoming/past events
 * against this date; the browser then re-checks against the real date after it loads.
 */
export const contentDate = Date.parse("2026-11-27T00:00:00+05:30");

/** Events newest-first; "upcoming" is decided against a given time (build time on the server, now in the browser). */
export function splitEvents(now: number) {
  const sorted = [...eventsPage.list].sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  return {
    upcoming: sorted.filter((e) => Date.parse(e.endsAt) >= now),
    past: sorted.filter((e) => Date.parse(e.endsAt) < now).reverse(),
  };
}

export const getDestination = (slug: string) => destinationPages.list.find((d) => d.slug === slug);
export const getEvent = (slug: string) => eventsPage.list.find((e) => e.slug === slug);

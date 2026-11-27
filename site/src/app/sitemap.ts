import type { MetadataRoute } from "next";
import { contentDate, destinationPages, eventsPage } from "@/lib/data";

const BASE = "https://www.jeewaeducation.lk";

/** Every public page, at the same URLs as the current live site. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(contentDate);
  const page = (path: string, priority = 0.7): MetadataRoute.Sitemap[number] => ({ url: `${BASE}${path}`, lastModified, priority });
  return [
    page("/", 1),
    page("/about", 0.8),
    page("/destinations", 0.9),
    ...destinationPages.list.map((d) => page(`/destinations/${d.slug}`, 0.9)),
    page("/services", 0.8),
    page("/ielts-pte", 0.8),
    page("/scholarships", 0.8),
    page("/students-in-australia", 0.7),
    page("/online-consultancy", 0.9),
    page("/events", 0.7),
    ...eventsPage.list.map((e) => page(`/events/${e.slug}`, 0.5)),
    page("/contact", 0.8),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}

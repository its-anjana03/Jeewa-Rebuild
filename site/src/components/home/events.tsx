import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EventCard } from "@/components/events/events-list";
import { contentDate, splitEvents } from "@/lib/data";

/** Next three upcoming events on the home page (same data as /events). */
export function Events() {
  const { upcoming, past } = splitEvents(contentDate);
  const list = (upcoming.length ? upcoming : past).slice(0, 3);
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="events-h">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="events-h" className="font-display text-[40px] font-extrabold leading-[1] tracking-[-0.035em] text-jeewa-900 sm:text-[60px]">
            Latest events
          </h2>
          <Link href="/events" className="font-display inline-flex items-center gap-1.5 font-bold text-jeewa-600 hover:underline">
            See more events <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {list.map((e) => (
            <li key={e.slug}>
              <EventCard e={e} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

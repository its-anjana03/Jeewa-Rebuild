import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { events } from "@/content/site";

export function Events() {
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
          {events.map((e) => (
            <li key={e.slug}>
              <Link href={`/events/${e.slug}`} className="group block overflow-hidden rounded-[24px] bg-jeewa-50 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-36px_rgba(0,13,61,0.6)]">
                <div className="relative aspect-[5/4] overflow-hidden bg-white">
                  <Image src={e.image} alt={e.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 grid w-[64px] place-items-center rounded-2xl bg-white py-2 text-center shadow-[0_10px_24px_-12px_rgba(0,13,61,0.6)]">
                    <span className="text-[12px] font-semibold uppercase tracking-wide text-logo-red">{e.month}</span>
                    <span className="font-display text-[26px] font-extrabold leading-none text-jeewa-900">{e.day}</span>
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-[21px] font-bold leading-tight tracking-tight text-jeewa-900">{e.title}</h3>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14.5px] text-ink-soft">
                    <span className="inline-flex items-center gap-1.5"><Clock className="size-4" /> {e.weekday}{e.time ? `, ${e.time}` : ""}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" /> {e.place}</span>
                  </p>
                  <span className="font-display mt-5 inline-flex items-center gap-1.5 font-bold text-jeewa-600">
                    Register <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

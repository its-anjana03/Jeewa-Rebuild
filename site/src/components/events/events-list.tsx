"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { contentDate, splitEvents, type EventItem } from "@/lib/data";
import { cn } from "@/lib/utils";

export function EventCard({ e, past = false }: { e: EventItem; past?: boolean }) {
  const [month] = e.monthLabel.split(" ");
  const time = e.dateLabel.split("@")[1]?.trim();
  return (
    <Link href={`/events/${e.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-36px_rgba(0,13,61,0.6)]">
      <div className="relative aspect-[5/4] overflow-hidden bg-jeewa-50">
        {e.image && <Image src={e.image} alt={e.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={cn("object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]", past && "grayscale-[35%]")} />}
        <span className="absolute left-4 top-4 grid w-[64px] place-items-center rounded-2xl bg-white py-2 text-center shadow-[0_10px_24px_-12px_rgba(0,13,61,0.6)]">
          <span className="text-[12px] font-semibold uppercase tracking-wide text-logo-red">{month.slice(0, 3)}</span>
          <span className="font-display text-[26px] font-extrabold leading-none text-jeewa-900">{e.day}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[21px] font-bold leading-tight tracking-tight text-jeewa-900">{e.title}</h3>
        <p className="mt-3 grid gap-1 text-[14.5px] text-ink-soft">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4 shrink-0" aria-hidden /> {e.dayLabel}
            {time && time !== "12:00 am" ? `, ${time}` : ""}
          </span>
          <span className="inline-flex items-start gap-1.5">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> {e.location.trim()}
          </span>
        </p>
        <span className="font-display mt-auto inline-flex items-center gap-1.5 pt-5 font-bold text-jeewa-600">
          {past ? "See event details" : "Register"} <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

/** Upcoming and past events. The server splits by content date; the browser re-checks against today. */
export function EventsList() {
  const [now, setNow] = useState(contentDate);
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
  }, []);
  const { upcoming, past } = splitEvents(now);
  const list = tab === "upcoming" ? upcoming : past;

  return (
    <div>
      <div role="tablist" aria-label="Events" className="inline-flex rounded-full bg-jeewa-50 p-1 ring-1 ring-line">
        {(["upcoming", "past"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            aria-controls="events-panel"
            onClick={() => setTab(t)}
            className={cn("font-display h-11 rounded-full px-6 text-[15.5px] font-bold transition-colors", tab === t ? "bg-jeewa-600 text-white" : "text-jeewa-900 hover:bg-white")}
          >
            {t === "upcoming" ? `Upcoming (${upcoming.length})` : `Past events (${past.length})`}
          </button>
        ))}
      </div>
      <div id="events-panel" role="tabpanel" aria-label={tab === "upcoming" ? "Upcoming events" : "Past events"}>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => (
            <li key={e.slug}>
              <EventCard e={e} past={tab === "past"} />
            </li>
          ))}
        </ul>
      </div>
      {list.length === 0 && <p className="mt-10 rounded-2xl bg-jeewa-50 px-5 py-4 text-ink-soft">No upcoming events right now. Follow us on Facebook or call any branch for the next dates.</p>}
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { grantCards, scholarships } from "@/content/site";

/** Real scholarship results plus the real grant cards in a swipeable strip. */
export function Scholarships() {
  const strip = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.8, behavior: "smooth" });
  const lk = scholarships.filter((s) => !s.source);

  return (
    <section className="relative overflow-hidden bg-jeewa-900 py-24 text-white sm:py-32" aria-labelledby="sch-h">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_85%_0%,rgba(0,65,163,0.7),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:items-end">
          <h2 id="sch-h" className="font-display max-w-[14ch] text-[40px] font-extrabold leading-[1] tracking-[-0.035em] sm:text-[60px]">
            Popular scholarships for high achievers
          </h2>
          <div>
            <p className="text-[18px] leading-relaxed text-white/80">
              There are many scholarships available to assist you financially with your studies in Australia. Our team can help you to find out the scholarships offered by various Australian Education providers, based on your academic merit.
            </p>
            <Link href="/scholarships" className="font-display mt-5 inline-flex items-center gap-1.5 font-bold text-white underline decoration-white/40 hover:decoration-white">
              Learn more about scholarships <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[22px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {lk.map((s) => (
            <li key={s.name} className="bg-jeewa-900/90 p-6">
              <span className="font-display text-[28px] font-extrabold leading-none tracking-tight text-white">{s.award.replace(" scholarship", "")}</span>
              <span className="mt-1 block text-[14px] text-jeewa-200">scholarship</span>
              <span className="font-display mt-5 block text-[17px] font-bold">{s.name}</span>
              <span className="mt-0.5 block text-[14.5px] leading-snug text-white/70">
                {s.course} · {s.uni}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-14">
        <div className="mx-auto mb-5 flex max-w-[1360px] items-center justify-between px-4 sm:px-8">
          <p className="font-display text-[17px] font-bold">Recent visa grants</p>
          <div className="flex gap-2">
            <button type="button" aria-label="Scroll back" onClick={() => move(-1)} className="grid size-12 place-items-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-white/10">
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" aria-label="Scroll forward" onClick={() => move(1)} className="grid size-12 place-items-center rounded-full bg-white text-jeewa-900 transition-colors hover:bg-jeewa-100">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
        <div
          ref={strip}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:px-[max(2rem,calc((100vw-1360px)/2+2rem))]"
          tabIndex={0}
          aria-label="Visa grant and scholarship announcements"
        >
          {grantCards.map((g, i) => (
            <div key={g} className="relative aspect-square w-[72vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-[20px] bg-white sm:w-[300px]">
              <Image src={g} alt={`Visa grant announcement ${i + 1}`} fill sizes="320px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, BadgeCheck, GraduationCap } from "lucide-react";
import { grantCards, stories } from "@/content/site";
import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/* Wall tiles: the real visa-grant cards interleaved with real student photos. */
const tiles = grantCards.flatMap((g, i) => {
  const s = stories[i % stories.length];
  return i % 2 === 0 ? [{ src: g, alt: "Visa grant and scholarship card" }, { src: s.image, alt: s.name }] : [{ src: g, alt: "Visa grant and scholarship card" }];
});
const columns = Array.from({ length: 4 }, (_, c) => tiles.filter((_, i) => i % 4 === c));

/* Feed of real results: names, awards and courses exactly as published on jeewaeducation.lk. */
const feed = [
  { name: "Madushika Ramanayake", line: "100% scholarship · Doctor of Philosophy", where: "Deakin University", img: "/images/people/madushika.webp", kind: "scholarship" },
  { name: "Punsara Sandali", line: "Visa granted on the first attempt", where: "Curtin University", img: "/images/people/punsara.webp", kind: "visa" },
  { name: "Savinya Sewmindhi", line: "AUD 10,000 scholarship · Master of Data Science", where: "University of Western Australia", img: "/images/grants/4.webp", kind: "scholarship" },
  { name: "Darshika Wijesena", line: "Offer in 10 days, visa within a month", where: "Adelaide University", img: "/images/people/darshika.webp", kind: "visa" },
  { name: "Resandu Thilakarathne", line: "100% scholarship · Bachelor of Commerce", where: "Deakin University", img: "/images/people/resandu.webp", kind: "scholarship" },
  { name: "Vinuli Perera", line: "Visa granted within one month", where: "Flinders University", img: "/images/people/vinuli.webp", kind: "visa" },
  { name: "Ashni Attanayake", line: "50% scholarship · Bachelor of Laws", where: "Australian Catholic University", img: "/images/people/ashni.webp", kind: "scholarship" },
] as const;

function ResultsFeed() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(3);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setN((v) => v + 1), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  const visible = Array.from({ length: 3 }, (_, i) => ({ ...feed[(n - 1 - i) % feed.length], key: n - i }));

  return (
    <div className="mx-auto w-full max-w-[400px] rounded-[24px] bg-white/85 p-3 shadow-[0_40px_80px_-40px_rgba(0,13,61,0.55),0_0_0_1px_rgba(0,65,163,0.08)] backdrop-blur-xl">
      <p className="font-display flex items-center justify-between px-3 pb-2 pt-1 text-[13.5px] font-bold text-jeewa-900">
        Recent results
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-logo-green">
          <span className="size-1.5 rounded-full bg-logo-green" /> jeewaeducation.lk
        </span>
      </p>
      <ul className="flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {visible.map((f) => (
            <motion.li
              key={f.key}
              layout
              initial={{ opacity: 0, y: -24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-4 ring-1 ring-line"
            >
              <span className="relative size-12 shrink-0 overflow-hidden rounded-xl">
                <Image src={f.img} alt="" fill sizes="48px" className="object-cover object-[50%_20%]" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="font-display block truncate text-[15px] font-bold text-ink">{f.name}</span>
                <span className="block truncate text-[13px] text-ink-soft">{f.line}</span>
                <span className="block truncate text-[12.5px] font-semibold text-jeewa-600">{f.where}</span>
              </span>
              {f.kind === "visa" ? (
                <BadgeCheck className="size-5 shrink-0 text-logo-green" aria-label="Visa granted" />
              ) : (
                <GraduationCap className="size-5 shrink-0 text-logo-red" aria-label="Scholarship" />
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

export function ResultsWallHero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative isolate overflow-hidden bg-jeewa-50" aria-labelledby="wall-h">
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{ background: "radial-gradient(70% 60% at 78% 40%, #c4d7f6 0%, rgba(196,215,246,0) 70%), linear-gradient(#f3f7fd, #e9f0fb)" }}
      />

      <div className="mx-auto grid min-h-[100svh] max-w-[1360px] grid-cols-1 content-center gap-8 px-4 pb-16 lg:gap-12 pt-[120px] sm:px-8 lg:grid-cols-[minmax(0,640px)_1fr] lg:pt-[110px]">
        <div className="order-1 min-w-0">
          <motion.h1
            id="wall-h"
            className="font-display text-[48px] font-extrabold leading-[0.96] tracking-[-0.04em] text-jeewa-900 sm:text-[68px] lg:text-[84px]"
          >
            {["Where ambition", "meets"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block text-jeewa-600"
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease }}
              >
                opportunity.
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-ink-soft sm:text-[19px]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
          >
            Jeewa Education, an award-winning international education consultancy in Sri Lanka and Australia, guiding students from the first question to a visa, a scholarship and life on campus.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
          >
            <Link
              href="/online-consultancy"
              className="font-display group inline-flex h-14 items-center gap-3 rounded-full bg-logo-red pl-7 pr-2 text-[16.5px] font-bold text-white shadow-[0_16px_36px_-16px_rgba(191,33,37,0.95)] transition-colors hover:bg-logo-red-deep"
            >
              Book a free consultation
              <span className="grid size-10 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-[18px]" />
              </span>
            </Link>
            <Link
              href="/scholarships"
              className="font-display inline-flex h-14 items-center rounded-full bg-white px-6 text-[16px] font-bold text-jeewa-900 ring-1 ring-line transition-colors hover:bg-jeewa-100"
            >
              See scholarships
            </Link>
          </motion.div>

          <motion.dl
            className="mt-12 flex flex-wrap gap-x-7 gap-y-5 sm:gap-x-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            {[
              { v: 8000, s: "+", l: "Students" },
              { v: 6000, s: "+", l: "Alumni" },
              { v: 23, s: "", l: "Years, since 2003" },
            ].map((x) => (
              <div key={x.l}>
                <dt className="sr-only">{x.l}</dt>
                <dd>
                  <NumberTicker value={x.v} suffix={x.s} className="font-display block text-[30px] font-extrabold leading-none tracking-tight text-jeewa-900 sm:text-[34px]" />
                  <span className="mt-1.5 block text-[14.5px] text-ink-soft">{x.l}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* the 3D wall (after Aceternity 3D Marquee) */}
        <div aria-hidden className="pointer-events-none relative order-2 -mx-4 overflow-hidden lg:overflow-visible h-[420px] sm:-mx-8 sm:h-[520px] lg:absolute lg:inset-y-0 lg:right-[-8%] lg:-z-10 lg:mx-0 lg:h-auto lg:w-[68%]">
          <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_80%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,#000_22%,#000_90%,transparent),linear-gradient(to_bottom,transparent,#000_12%,#000_86%,transparent)] lg:[mask-composite:intersect]">
            <div className="absolute left-1/2 top-1/2 size-[1500px] -translate-x-[46%] -translate-y-[44%] scale-[0.5] sm:scale-[0.7] lg:scale-100">
              <div className="grid size-full origin-center grid-cols-4 gap-6 [transform:rotateX(52deg)_rotateZ(-38deg)] [transform-style:preserve-3d]">
                {columns.map((col, c) => (
                  <motion.div
                    key={c}
                    className="flex flex-col gap-6"
                    animate={reduce ? undefined : { y: c % 2 === 0 ? [0, -260] : [-260, 0] }}
                    transition={{ duration: c % 2 === 0 ? 26 : 32, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
                  >
                    {[...col, ...col].map((t, i) => (
                      <div key={i} className="relative aspect-square overflow-hidden rounded-2xl bg-white shadow-[0_30px_50px_-28px_rgba(0,13,61,0.55)] ring-1 ring-jeewa-900/5">
                        <Image src={t.src} alt="" fill sizes="340px" className="object-cover object-[50%_25%]" />
                      </div>
                    ))}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          className={cn("relative z-10 order-3 -mt-36 w-full self-end sm:-mt-44 lg:mt-0 lg:mb-4 lg:w-auto lg:justify-self-end")}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease }}
        >
          <ResultsFeed />
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, BadgeCheck, Phone } from "lucide-react";
import { arrivalStory, contact, destPartners, destinations, stories } from "@/content/site";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { RouteMap } from "./route-map";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/** What the visitor sees at the end of the route: a real student, or that country's partner universities. */
function ArrivalCard({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const d = destinations.find((x) => x.slug === slug)!;
  const story = arrivalStory[slug];
  const logos = destPartners[slug] ?? [];
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={slug}
        initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
        transition={{ duration: 0.45, ease, delay: 0.15 }}
        className={cn(
          "rounded-[22px] bg-white text-ink shadow-[0_30px_60px_-30px_rgba(0,8,20,0.75),0_0_0_1px_rgba(255,255,255,0.08)]",
          compact ? "p-3.5" : "p-4",
        )}
      >
        {story ? (
          <div className="flex items-center gap-3.5">
            <span className={cn("relative shrink-0 overflow-hidden rounded-2xl", compact ? "size-14" : "size-[72px]")}>
              <Image src={story.image} alt={story.name} fill sizes="72px" className="object-cover object-[50%_22%]" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="flex items-center gap-1.5 text-[13px] font-semibold text-logo-green">
                <BadgeCheck className="size-4" /> {story.line}
              </span>
              <span className="font-display mt-1 block text-[17px] font-bold">{story.name}</span>
              <span className="mt-0.5 block text-[13.5px] text-ink-soft">{story.where}</span>
            </span>
          </div>
        ) : (
          <div>
            <p className="font-display px-1 text-[14px] font-bold text-jeewa-900">Partner universities in {d.name}</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {logos.map((l) => (
                <span key={l.name} className="relative grid aspect-[2.4/1] place-items-center rounded-xl bg-white ring-1 ring-line">
                  <span className="relative block h-[86%] w-[88%]">
                    <Image src={l.src} alt={l.name} fill sizes="170px" className="object-contain [transform:scale(1.35)]" />
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export function HomeHero() {
  const [sel, setSel] = useState(0);
  const d = destinations[sel];
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const people = stories.map((s) => ({ name: s.name, image: s.image }));

  function onKey(e: React.KeyboardEvent, i: number) {
    const n = destinations.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setSel(next);
    tabs.current[next]?.focus();
  }

  /* Headline and intro are visible from the first frame (they are the largest paint); only secondary parts fade in. */
  const rise = (delay: number) => ({
    initial: reduce ? false : { y: 14 },
    animate: { y: 0 },
    transition: { duration: 0.9, delay, ease },
  });
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section aria-labelledby="hero-h" className="relative isolate overflow-hidden text-white">
      {/* lighter Jeewa blue at the top, deepening to the live site's navy */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(55% 60% at 78% 30%, rgba(77,140,230,0.45) 0%, rgba(77,140,230,0) 70%), linear-gradient(180deg, #0a4cb4 0%, #0041a3 26%, #00307f 62%, #001a52 100%)",
        }}
      />

      {/* desktop: the map frames the route on the right half */}
      <div className="absolute right-0 top-0 -z-10 hidden h-[calc(100svh-40px)] min-h-[720px] w-[60%] [mask-image:linear-gradient(to_right,transparent,#000_22%)] lg:block">
        <RouteMap selected={d.slug} className="size-full" pad={{ top: 0.2, right: 0.1, bottom: 0.34, left: 0.24 }} dotOpacity={0.26} />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-40px)] max-w-[1360px] grid-cols-1 px-4 pb-10 pt-[100px] sm:px-8 lg:grid-cols-[minmax(0,660px)_1fr] lg:pb-10 lg:pt-[124px]">
        <div className="flex min-w-0 flex-col">
          <LayoutGroup>
            <motion.h1
              id="hero-h"
              layout
              className="font-display text-[38px] font-extrabold leading-[1] tracking-[-0.035em] min-[400px]:text-[42px] sm:text-[60px] lg:text-[62px]"
              {...rise(0)}
            >
              <motion.span layout className="block">Study in</motion.span>
              <motion.span
                layout
                transition={{ layout: { duration: 0.55, ease } }}
                className="relative my-1.5 inline-flex rounded-[16px] bg-white px-3.5 pb-1.5 pt-0.5 text-jeewa-700 shadow-[0_18px_40px_-18px_rgba(0,8,20,0.6)] sm:rounded-[18px] sm:px-4"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={d.slug} className="inline-block whitespace-nowrap">
                    {d.name.split("").map((ch, i) => (
                      <motion.span
                        key={i}
                        className="inline-block"
                        initial={reduce ? false : { opacity: 0, filter: "blur(8px)", y: 12 }}
                        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, filter: "blur(6px)", y: -8, transition: { duration: 0.2 } }}
                        transition={{ duration: 0.45, delay: i * 0.022, ease }}
                      >
                        {ch === " " ? " " : ch}
                      </motion.span>
                    ))}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
              <motion.span layout className="block">with Jeewa Education</motion.span>
            </motion.h1>

            <motion.p layout className="mt-5 max-w-[46ch] text-[16.5px] leading-relaxed text-white/85 sm:text-[18px]" {...rise(0.05)}>
              The leader in international education. For 23 years we have guided Sri Lankan students abroad, and our own offices in Brisbane, Melbourne and Perth look after them when they land.
            </motion.p>
          </LayoutGroup>

          {/* phone: the map strip sits right under the headline */}
          <motion.div className="relative mt-6 lg:hidden" {...rise(0.1)}>
            <div className="overflow-hidden rounded-[22px] bg-white/[0.06] ring-1 ring-white/15">
              <RouteMap selected={d.slug} className="aspect-[16/11] w-full" initialAspect={16 / 11} labels={false} minWidth={60} pad={{ top: 0.16, right: 0.1, bottom: 0.3, left: 0.1 }} />
            </div>
            <div className="relative -mt-12 px-3">
              <ArrivalCard slug={d.slug} compact />
            </div>
          </motion.div>

          {/* destination tabs */}
          <motion.div {...fade(0.25)} className="mt-6 lg:mt-7">
            <p id="dest-label" className="font-display mb-3 text-[14px] font-semibold text-white/70">
              Choose where you’d like to study
            </p>
            <div
              role="tablist"
              aria-labelledby="dest-label"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {destinations.map((x, i) => (
                <button
                  key={x.slug}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${x.slug}`}
                  aria-selected={i === sel}
                  aria-controls="dest-panel"
                  tabIndex={i === sel ? 0 : -1}
                  onClick={() => setSel(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "font-display relative flex h-12 shrink-0 items-center gap-2 rounded-full pl-1.5 pr-4 text-[15px] font-semibold transition-colors duration-300",
                    i === sel ? "text-jeewa-900" : "bg-white/[0.07] text-white/85 ring-1 ring-white/15 hover:bg-white/15 hover:text-white",
                  )}
                >
                  {i === sel && (
                    <motion.span layoutId="dest-chip" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 36 }} />
                  )}
                  <span className="relative size-9 overflow-hidden rounded-full">
                    <Image src={x.image} alt="" fill sizes="36px" className="object-cover" />
                  </span>
                  <span className="relative">{x.name}</span>
                </button>
              ))}
            </div>

            <div id="dest-panel" role="tabpanel" aria-labelledby={`tab-${d.slug}`} aria-live="polite" className="mt-4 min-h-[48px] text-[15px] leading-snug text-white/80">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={d.slug}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3, ease }}
                >
                  Intakes <b className="font-semibold text-white">{d.intakes}</b>
                  <span className="text-white/40"> · </span>
                  <b className="font-semibold text-white">{d.partners}</b> partner universities &amp; colleges
                  <span className="text-white/40"> · </span>
                  <Link href={`/destinations/${d.slug}`} className="inline-flex items-center gap-0.5 font-semibold text-white underline decoration-white/40 hover:decoration-white">
                    Explore {d.name} <ArrowUpRight className="size-3.5" />
                  </Link>
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div className="mt-7 flex flex-wrap items-center gap-3" {...fade(0.32)}>
            <Link
              href="#book"
              className="font-display group inline-flex h-14 items-center gap-3 rounded-full bg-logo-red pl-7 pr-2 text-[16.5px] font-bold text-white shadow-[0_16px_36px_-16px_rgba(120,10,14,0.9)] transition-colors hover:bg-logo-red-deep"
            >
              Book a free consultation
              <span className="grid size-10 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-[18px]" />
              </span>
            </Link>
            <a
              href={contact.headOfficePhone.href}
              className="inline-flex h-14 items-center gap-2.5 rounded-full px-5 font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10"
            >
              <Phone className="size-4" /> {contact.headOfficePhone.label}
            </a>
          </motion.div>

          {/* calm trust line */}
          <motion.div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/15 pt-6 lg:mt-9" {...fade(0.45)}>
            <AvatarCircles people={people} ring="ring-[#00307f]" />
            <p className="min-w-[240px] flex-1 text-[15px] leading-snug text-white/85">
              <b className="font-display font-bold text-white">23 years · 7 branches · 8000+ students</b>
              <span className="block text-white/65">4 offices in Sri Lanka, 3 in Australia</span>
            </p>
          </motion.div>
        </div>

        {/* desktop: arrival card sits at the end of the route */}
        <div className="relative hidden lg:block">
          <motion.div className="absolute bottom-6 right-0 w-[380px]" {...fade(0.6)}>
            <ArrivalCard slug={d.slug} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

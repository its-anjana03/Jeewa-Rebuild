"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import pinsData from "@/content/map-pins.json";
import { contact, destinations, stories } from "@/content/site";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const W = pinsData.width;
const H = pinsData.height;
const pins = pinsData.pins as Record<string, { x: number; y: number }>;
const O = pins.origin;

function arc(to: { x: number; y: number }) {
  const mx = (O.x + to.x) / 2;
  const dist = Math.hypot(to.x - O.x, to.y - O.y);
  const my = Math.min(O.y, to.y) - dist * 0.32;
  return `M ${O.x} ${O.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

const routes = destinations.flatMap((d) =>
  d.cities.map((c) => ({ dest: d.slug, city: c.name, office: !!c.office, p: pins[`${d.slug}:${c.name}`], path: arc(pins[`${d.slug}:${c.name}`]) })),
);

const pct = (p: { x: number; y: number }) => ({ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` });

export function RouteHero() {
  const [sel, setSel] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  const d = destinations[sel];
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!auto || reduce) return;
    timer.current = setInterval(() => setSel((s) => (s + 1) % destinations.length), 4800);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [auto, reduce]);

  const choose = useCallback((i: number) => {
    setAuto(false);
    setSel(i);
  }, []);

  const people = useMemo(() => stories.map((s) => ({ name: s.name, image: s.image })), []);

  return (
    <section
      aria-label="Study destinations"
      className="relative isolate overflow-hidden bg-jeewa-900 text-white"
      onPointerEnter={() => setAuto(false)}
    >
      {/* depth: the live site's band gradient, re-centred on the route */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(60% 70% at 70% 62%, #0041a3 0%, #003994 22%, #002770 48%, #000d3d 78%, #000814 100%)",
        }}
      />

      {/* map */}
      <div
        aria-hidden
        className="pointer-events-none absolute -z-10 bottom-[173px] left-[-205%] w-[318%] sm:bottom-[120px] sm:left-[-176%] sm:w-[285%] lg:bottom-auto lg:left-[-42%] lg:top-[24px] lg:w-[141%]"
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        <Image src="/images/world-dots.svg" alt="" fill loading="eager" className="object-contain opacity-[0.22] [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_88%,transparent)]" unoptimized />
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
          <defs>
            <linearGradient id="route-glow" gradientUnits="userSpaceOnUse" x1={O.x} y1={O.y} x2={O.x + 60} y2={O.y + 30}>
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#8fb3ec" />
            </linearGradient>
          </defs>
          {routes.map((r) => (
            <path key={r.city} d={r.path} fill="none" stroke="#ffffff" strokeOpacity={0.14} strokeWidth={0.22} strokeDasharray="0.6 0.9" />
          ))}
          <AnimatePresence>
            {routes
              .filter((r) => r.dest === d.slug)
              .map((r, i) => (
                <g key={`${d.slug}-${r.city}`}>
                  <motion.path
                    d={r.path}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={0.42}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.4 } }}
                    transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : i * 0.18, ease }}
                  />
                  {!reduce && (
                    <circle r={0.75} fill="#ffffff">
                      <animateMotion dur="3.2s" repeatCount="indefinite" path={r.path} begin={`${1 + i * 0.3}s`} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.2 1" />
                    </circle>
                  )}
                </g>
              ))}
          </AnimatePresence>
        </svg>

        {/* pins (HTML, so labels stay crisp) */}
        <span className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(O)}>
          <span className="relative block size-3.5 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.15)]" />
        </span>
        <span
          className="font-display absolute -translate-x-1/2 translate-y-3 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[12.5px] font-bold text-jeewa-900"
          style={pct(O)}
        >
          Jeewa Sri Lanka
        </span>
        {routes.map((r) => {
          const on = r.dest === d.slug;
          return (
            <span key={r.city} className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(r.p)}>
              {r.office && (
                <span className="absolute inset-0 m-auto size-3 animate-ping-slow rounded-full bg-logo-red motion-reduce:hidden" />
              )}
              <span
                className={cn(
                  "relative block rounded-full transition-all duration-500",
                  r.office ? "size-3 bg-logo-red ring-2 ring-white" : on ? "size-2.5 bg-white" : "size-1.5 bg-white/50",
                )}
              />
              <span
                className={cn(
                  "font-display absolute left-1/2 top-4 hidden -translate-x-1/2 whitespace-nowrap text-[12px] font-semibold transition-opacity duration-500 sm:block",
                  on || r.office ? "opacity-100" : "opacity-0",
                )}
              >
                {r.office ? `Jeewa ${r.city}` : r.city}
              </span>
            </span>
          );
        })}
      </div>

      {/* left fade keeps the copy legible over the map */}
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 hidden w-[58%] bg-gradient-to-r from-jeewa-900 via-jeewa-900/80 to-transparent lg:block" />

      <div className="mx-auto grid min-h-[100svh] max-w-[1360px] grid-cols-1 grid-rows-[1fr_auto] px-4 pt-[112px] sm:px-8 lg:pt-[136px]">
        <div className="grid min-w-0 grid-cols-1 items-start">
          <div className="min-w-0 max-w-[780px]">
            <LayoutGroup>
              <motion.h1
                layout
                className="font-display text-[38px] font-extrabold leading-[0.98] tracking-[-0.035em] min-[400px]:text-[42px] sm:text-[64px] lg:text-[74px]"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease }}
              >
                <motion.span layout className="block">
                  Study in
                </motion.span>
                <motion.span
                  layout
                  transition={{ layout: { duration: 0.6, ease } }}
                  className="relative my-1.5 inline-flex rounded-[18px] bg-jeewa-600 px-4 pb-2 pt-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-2px_0_rgba(0,8,20,0.35),0_18px_40px_-18px_rgba(0,65,163,0.9)] sm:px-5"
                  aria-live="polite"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={d.slug} className="inline-block whitespace-nowrap">
                      {d.name.split("").map((ch, i) => (
                        <motion.span
                          key={i}
                          className="inline-block"
                          initial={reduce ? false : { opacity: 0, filter: "blur(10px)", y: 14 }}
                          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, filter: "blur(8px)", y: -10, transition: { duration: 0.25 } }}
                          transition={{ duration: 0.5, delay: i * 0.025, ease }}
                        >
                          {ch === " " ? " " : ch}
                        </motion.span>
                      ))}
                    </motion.span>
                  </AnimatePresence>
                </motion.span>
                <motion.span layout className="block text-jeewa-200">
                  with Jeewa Education
                </motion.span>
              </motion.h1>
            </LayoutGroup>

            <motion.p
              className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-jeewa-100/85 sm:text-[19px]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
            >
              The leader in international education. For 23 years we have guided Sri Lankan students abroad, with our own offices in Brisbane, Melbourne and Perth when they land.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease }}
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
              <a
                href={contact.headOfficePhone.href}
                className="inline-flex h-14 items-center gap-2.5 rounded-full px-5 font-semibold text-white/90 ring-1 ring-white/25 transition-colors hover:bg-white/10"
              >
                <Phone className="size-4" /> {contact.headOfficePhone.label}
              </a>
            </motion.div>
            <motion.div
              role="tablist"
              aria-label="Choose a destination"
              className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease }}
            >
              {destinations.map((x, i) => (
                <button
                  key={x.slug}
                  role="tab"
                  aria-selected={i === sel}
                  onClick={() => choose(i)}
                  className={cn(
                    "font-display relative flex h-11 shrink-0 items-center gap-2 rounded-full pl-1.5 pr-4 text-[14.5px] font-semibold transition-colors duration-300",
                    i === sel ? "text-jeewa-900" : "text-white/80 hover:bg-white/10 hover:text-white",
                  )}
                >
                  {i === sel && (
                    <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                  )}
                  <span className="relative size-8 overflow-hidden rounded-full ring-1 ring-white/30">
                    <Image src={x.image} alt="" fill sizes="32px" className="object-cover" />
                  </span>
                  <span className="relative">{x.name}</span>
                </button>
              ))}
            </motion.div>

            <div className="mt-5 min-h-[76px]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={d.slug}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -6, filter: "blur(6px)" }}
                  transition={{ duration: 0.4, ease }}
                >
                  <span className="relative hidden h-[68px] w-[96px] shrink-0 overflow-hidden rounded-xl ring-1 ring-white/20 sm:block">
                    <Image src={d.image} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                  <p className="text-[15px] leading-snug text-jeewa-100/80">
                    <span className="block text-white">
                      Intakes <b className="font-semibold">{d.intakes}</b>
                      <span className="text-white/40"> · </span>
                      <b className="font-semibold">{d.partners}</b> partner institutions listed
                    </span>
                    <Link href={`/destinations/${d.slug}`} className="font-display mt-1 inline-flex items-center gap-1 font-bold text-white underline decoration-white/40 hover:decoration-white">
                      Explore {d.name} <ArrowUpRight className="size-4" />
                    </Link>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>

        {/* trust bar */}
        <motion.div
          className="mt-[250px] grid gap-6 sm:mt-[360px] border-t border-white/12 py-7 sm:grid-cols-[auto_1fr] sm:items-center lg:mt-14 lg:grid-cols-[auto_auto_1fr]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.7 }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <AvatarCircles people={people} />
            <p className="text-[15px] leading-snug text-jeewa-100/80">
              <NumberTicker value={8000} suffix="+" className="font-display block text-[22px] font-extrabold text-white" />
              students guided since 2003
            </p>
          </div>
          <p className="text-[15px] leading-snug text-jeewa-100/80 lg:border-l lg:border-white/12 lg:pl-8">
            <span className="font-display block text-[17px] font-bold text-white">7 branches, 2 countries</span>
            Battaramulla · Panadura · Kandy · Matara · Brisbane · Melbourne · Perth
          </p>
        </motion.div>
      </div>
    </section>
  );
}

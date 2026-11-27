"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { branches, onshore, partners } from "@/content/site";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";

const ease = [0.16, 1, 0.3, 1] as const;

/* Desktop diagram geometry (viewBox 1200 x 460) */
const left = branches.sriLanka.map((name, i) => ({ name, x: 150, y: 80 + i * 100 }));
const right = branches.australia.map((name, i) => ({ name, x: 1050, y: 130 + i * 100 }));
const hub = { x: 600, y: 230 };
const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const mx = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

function Beam({ d, delay, reverse }: { d: string; delay: number; reverse?: boolean }) {
  return (
    <>
      <path d={d} fill="none" stroke="#c9d7ef" strokeWidth={2} />
      <path
        d={d}
        fill="none"
        stroke="url(#beam)"
        strokeWidth={3.5}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="0.22 0.78"
        className="motion-reduce:hidden"
        style={{
          animation: `beam 3.6s cubic-bezier(.45,0,.2,1) ${delay}s infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      />
    </>
  );
}

function Node({ label, sub, x, y, tone }: { label: string; sub: string; x: number; y: number; tone: "lk" | "au" }) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${(x / 1200) * 100}%`, top: `${(y / 460) * 100}%` }}
    >
      <div className="flex items-center gap-3 whitespace-nowrap rounded-2xl bg-white py-2.5 pl-2.5 pr-5 shadow-[0_1px_0_var(--color-line),0_14px_30px_-18px_rgba(0,13,61,0.45)] ring-1 ring-line">
        <span
          className={
            "font-display grid size-9 place-items-center rounded-xl text-[12px] font-extrabold text-white " +
            (tone === "lk" ? "bg-jeewa-600" : "bg-logo-red")
          }
        >
          {tone === "lk" ? "LK" : "AU"}
        </span>
        <span className="leading-tight">
          <span className="font-display block text-[16px] font-bold">{label}</span>
          <span className="text-[12.5px] text-ink-soft">{sub}</span>
        </span>
      </div>
    </div>
  );
}

export function OnshoreNetwork() {
  return (
    <section className="relative bg-white py-24 sm:py-32" aria-labelledby="onshore-h">
      <style>{`@keyframes beam { from { stroke-dashoffset: 1; } to { stroke-dashoffset: -0.22; } }`}</style>
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,480px)] lg:items-end">
          <motion.h2
            id="onshore-h"
            className="font-display max-w-[16ch] text-[40px] font-extrabold leading-[1] tracking-[-0.035em] text-jeewa-900 sm:text-[60px]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.9, ease }}
          >
            We don’t stop when you get your visa
          </motion.h2>
          <p className="text-[18px] leading-relaxed text-ink-soft">
            Jeewa’s support continues after you land. Our Australian teams provide a familiar point of contact while you settle in, connect and move forward.
          </p>
        </div>

        {/* network diagram: desktop */}
        <div className="relative mt-16 hidden aspect-[1200/460] lg:block">
          <svg viewBox="0 0 1200 460" className="absolute inset-0 size-full">
            <defs>
              <linearGradient id="beam" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#0041a3" stopOpacity="0" />
                <stop offset="0.5" stopColor="#0041a3" />
                <stop offset="1" stopColor="#bf2125" />
              </linearGradient>
            </defs>
            {left.map((n, i) => (
              <Beam key={n.name} d={curve({ x: n.x + 110, y: n.y }, { x: hub.x - 70, y: hub.y })} delay={i * 0.35} />
            ))}
            {right.map((n, i) => (
              <Beam key={n.name} d={curve({ x: hub.x + 70, y: hub.y }, { x: n.x - 110, y: n.y })} delay={1.2 + i * 0.35} />
            ))}
          </svg>
          {left.map((n) => (
            <Node key={n.name} label={n.name} sub="Sri Lanka branch" x={n.x} y={n.y} tone="lk" />
          ))}
          {right.map((n) => (
            <Node key={n.name} label={`Jeewa ${n.name}`} sub="Onshore office, Australia" x={n.x} y={n.y} tone="au" />
          ))}
          <div
            className="absolute grid size-[150px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_0_0_10px_rgba(0,65,163,0.06),0_0_0_22px_rgba(0,65,163,0.04),0_30px_60px_-30px_rgba(0,13,61,0.6)] ring-1 ring-line"
            style={{ left: "50%", top: `${(hub.y / 460) * 100}%` }}
          >
            <div className="relative h-[78px] w-[92px]">
              <Image src="/images/logo-header-trim.png" alt="Jeewa Education" fill sizes="92px" className="object-contain" />
            </div>
          </div>
        </div>

        {/* network: phone */}
        <div className="mt-12 grid gap-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {branches.sriLanka.map((b) => (
              <span key={b} className="font-display rounded-xl bg-jeewa-50 px-3 py-2.5 text-[15px] font-bold text-jeewa-900 ring-1 ring-line">
                {b}
              </span>
            ))}
          </div>
          <div className="mx-auto h-8 w-0.5 bg-gradient-to-b from-jeewa-600 to-logo-red" />
          <div className="mx-auto grid size-24 place-items-center rounded-full bg-white shadow-[0_20px_40px_-24px_rgba(0,13,61,0.7)] ring-1 ring-line">
            <div className="relative h-[52px] w-[61px]">
              <Image src="/images/logo-header-trim.png" alt="Jeewa Education" fill sizes="61px" className="object-contain" />
            </div>
          </div>
          <div className="mx-auto h-8 w-0.5 bg-gradient-to-b from-logo-red to-logo-red/40" />
          <div className="grid grid-cols-3 gap-2">
            {branches.australia.map((b) => (
              <span key={b} className="font-display rounded-xl bg-logo-red px-2 py-2.5 text-center text-[14px] font-bold text-white">
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* onshore services */}
        <div className="mt-20 grid gap-4 md:grid-cols-3">
          {onshore.map((s, i) => (
            <motion.article
              key={s.brand}
              className="group relative overflow-hidden rounded-[22px] bg-jeewa-900 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={s.image}
                  alt={`${s.brand}: ${s.title}`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jeewa-900 via-jeewa-900/10 to-transparent" />
                <span className="font-display absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-bold text-jeewa-900">
                  {s.brand}
                </span>
              </div>
              <div className="relative -mt-14 p-6">
                <h3 className="font-display text-[22px] font-bold leading-tight">{s.title}</h3>
                <Link href="/students-in-australia" className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-white/90 hover:text-white">
                  Find more <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* partners */}
      <div className="mt-28 border-y border-line bg-jeewa-50/60 py-14">
        <div className="mx-auto mb-10 flex max-w-[1360px] flex-wrap items-end justify-between gap-4 px-4 sm:px-8">
          <h2 className="font-display text-[28px] font-extrabold tracking-tight text-jeewa-900 sm:text-[36px]">
            <NumberTicker value={60} suffix="+" /> partner universities
          </h2>
          <Link href="/destinations/australia" className="font-display inline-flex items-center gap-1.5 font-bold text-jeewa-600 hover:underline">
            See all partners <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="relative">
          <Marquee duration={60} className="[--gap:1rem]">
            {partners.slice(0, 12).map((p) => (
              <LogoTile key={p.name} {...p} />
            ))}
          </Marquee>
          <Marquee duration={60} reverse className="mt-4 [--gap:1rem]">
            {partners.slice(12, 24).map((p) => (
              <LogoTile key={p.name} {...p} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#f8fafe] to-transparent sm:w-48" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#f8fafe] to-transparent sm:w-48" />
        </div>
      </div>
    </section>
  );
}

function LogoTile({ name, src }: { name: string; src: string }) {
  return (
    <div className="relative grid h-24 w-44 shrink-0 place-items-center rounded-2xl bg-white ring-1 ring-line">
      <div className="relative h-16 w-32">
        <Image src={src} alt={name} fill sizes="128px" className="object-contain" />
      </div>
    </div>
  );
}

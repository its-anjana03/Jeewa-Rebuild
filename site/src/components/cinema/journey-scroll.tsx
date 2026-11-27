"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { steps } from "@/content/site";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/* One real photograph per step. */
const art = [
  { src: "/images/scenes/branch-opening.webp", alt: "Jeewa Education office" },
  { src: "/images/scenes/roadshow-hall.webp", alt: "University representatives at the Jeewa Australian Education Roadshow" },
  { src: "/images/people/darshika.webp", alt: "Darshika Wijesena with her offer documents" },
  { src: "/images/people/thiseni.webp", alt: "Thiseni Sahasna with her visa documents" },
  { src: "/images/onshore/flight.webp", alt: "Passport and boarding pass, My Flight Zone" },
  { src: "/images/onshore/potensure.webp", alt: "Airport pickup, Potensure" },
  { src: "/images/scenes/onshore-melbourne.webp", alt: "First Onshore Education and Migration Roadshow in Australia" },
];

/** Sticky scroll journey (after Aceternity Sticky Scroll Reveal). */
export function JourneyScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 70%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });

  return (
    <section className="relative z-10 bg-white pt-24 sm:pt-32" aria-labelledby="journey-h">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-end">
          <h2 id="journey-h" className="font-display max-w-[12ch] text-[40px] font-extrabold leading-[1] tracking-[-0.035em] text-jeewa-900 sm:text-[64px]">
            One clear path for everyone
          </h2>
          <p className="text-[18px] leading-relaxed text-ink-soft">
            Seven steps with a dedicated counsellor, and our Australian offices waiting when you land.
          </p>
        </div>

        <div ref={ref} className="relative mt-16 grid gap-10 pb-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <ol className="relative">
            <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-0.5 bg-jeewa-100" />
            <motion.span
              aria-hidden
              className="absolute left-[19px] top-6 w-0.5 origin-top bg-jeewa-600"
              style={{ height: "calc(100% - 48px)", scaleY: scrollYProgress }}
            />
            {steps.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[40px_1fr] gap-5 py-8 lg:min-h-[44vh] lg:py-10">
                <span
                  className={cn(
                    "font-display relative z-10 grid size-10 place-items-center rounded-full text-[15px] font-extrabold transition-colors duration-500",
                    i <= active ? "bg-jeewa-600 text-white" : "bg-white text-jeewa-300 ring-2 ring-jeewa-100",
                    i === 6 && i <= active && "bg-logo-red",
                  )}
                >
                  {i + 1}
                </span>
                <div>
                  <h3
                    className={cn(
                      "font-display text-[26px] font-bold leading-tight tracking-tight transition-colors duration-500 sm:text-[32px]",
                      i === active ? "text-jeewa-900" : "text-jeewa-900 lg:text-[#5d6b86]",
                    )}
                  >
                    {s.title}
                  </h3>
                  <p className={cn("mt-2 max-w-[44ch] text-[17px] leading-relaxed transition-colors duration-500", i === active ? "text-ink-soft" : "text-ink-soft lg:text-[#5d6b86]")}>{s.text}</p>
                  <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-[22px] lg:hidden">
                    <Image src={art[i].src} alt={art[i].alt} fill sizes="100vw" className="object-cover" />
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[14vh] aspect-[4/5] max-h-[72vh] w-full overflow-hidden rounded-[32px] bg-jeewa-900 shadow-[0_50px_90px_-50px_rgba(0,13,61,0.8)]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.08 }}
                  animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                  exit={{ opacity: 1 }}
                  transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1] }}
                >
                  <Image src={art[active].src} alt={art[active].alt} fill sizes="45vw" className="object-cover object-[50%_30%]" />
                </motion.div>
              </AnimatePresence>
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-jeewa-950/85 to-transparent" />
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  className="font-display absolute bottom-7 left-7 right-7 text-[15px] font-semibold text-white"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4, ease }}
                >
                  <span className="mr-3 inline-grid size-8 place-items-center rounded-full bg-white text-[13px] font-extrabold text-jeewa-900">{active + 1}</span>
                  {steps[active].title}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

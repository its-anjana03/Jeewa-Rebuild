"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { stories } from "@/content/site";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
/* Fixed tilts (not random) so server and client render the same stack. */
const tilt = [-6, 4, -3, 7, -8, 3, -4];

/** Stacked student portraits with the active story (after Aceternity Animated Testimonials). */
export function StudentStories() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const n = stories.length;
  const s = stories[active];

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused, reduce, n]);

  return (
    <section className="overflow-x-clip bg-jeewa-50 py-24 sm:py-32" aria-labelledby="stories-h" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <h2 id="stories-h" className="font-display max-w-[14ch] text-[40px] font-extrabold leading-[1] tracking-[-0.035em] text-jeewa-900 sm:text-[60px]">
          Our successful student stories
        </h2>

        <div className="mt-14 grid items-center gap-12 md:grid-cols-[minmax(0,460px)_1fr] md:gap-20">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px]">
            {stories.map((st, i) => {
              const on = i === active;
              const depth = (i - active + n) % n;
              return (
                <motion.div
                  key={st.name}
                  className="absolute inset-0 origin-bottom overflow-hidden rounded-[28px] bg-jeewa-100 shadow-[0_40px_70px_-40px_rgba(0,13,61,0.7)]"
                  animate={{
                    opacity: depth > 3 ? 0 : on ? 1 : 0.9 - depth * 0.15,
                    scale: on ? 1 : 0.94 - depth * 0.02,
                    rotate: on ? 0 : tilt[i % tilt.length],
                    y: on ? 0 : depth * -10,
                    zIndex: on ? 50 : 40 - depth,
                  }}
                  transition={{ duration: reduce ? 0 : 0.7, ease }}
                  aria-hidden={!on}
                >
                  <Image src={st.image} alt={st.name} fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover object-[50%_25%]" />
                </motion.div>
              );
            })}
          </div>

          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.figure
                key={s.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
                transition={{ duration: 0.5, ease }}
              >
                <Quote className="size-9 text-jeewa-200" aria-hidden />
                <blockquote className="font-display mt-4 text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-ink sm:text-[34px]">
                  {s.quote.split(" ").map((w, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={reduce ? false : { opacity: 0, filter: "blur(8px)", y: 4 }}
                      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                      transition={{ duration: 0.35, delay: 0.015 * i, ease }}
                    >
                      {w}&nbsp;
                    </motion.span>
                  ))}
                </blockquote>
                <p className="mt-5 max-w-[60ch] text-[16.5px] leading-relaxed text-ink-soft">{s.detail}</p>
                <figcaption className="mt-7">
                  <span className="font-display block text-[19px] font-bold text-jeewa-900">{s.name}</span>
                  <span className="block text-[15px] text-ink-soft">{s.course}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous story"
                onClick={() => setActive((a) => (a - 1 + n) % n)}
                className="grid size-12 place-items-center rounded-full bg-white text-jeewa-900 ring-1 ring-line transition-colors hover:bg-jeewa-600 hover:text-white"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next story"
                onClick={() => setActive((a) => (a + 1) % n)}
                className="grid size-12 place-items-center rounded-full bg-jeewa-600 text-white transition-colors hover:bg-jeewa-700"
              >
                <ArrowRight className="size-5" />
              </button>
              <div className="ml-2 flex" role="tablist" aria-label="Stories">
                {stories.map((st, i) => (
                  <button
                    key={st.name}
                    role="tab"
                    aria-selected={i === active}
                    aria-label={st.name}
                    onClick={() => setActive(i)}
                    className="grid h-11 min-w-6 place-items-center px-1"
                  >
                    <span className={cn("block h-1.5 rounded-full transition-all duration-500", i === active ? "w-8 bg-jeewa-600" : "w-1.5 bg-jeewa-200")} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

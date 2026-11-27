"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check, Phone, X } from "lucide-react";
import { contact, destinations } from "@/content/site";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const SLIDE_MS = 7000;

/* Real Jeewa photographs, captioned with the alt text used on jeewaeducation.lk */
const slides = [
  { src: "/images/scenes/roadshow-entrance.webp", caption: "Jeewa Australian Education Roadshow", pos: "50% 40%" },
  { src: "/images/scenes/onshore-event.webp", caption: "First Onshore Education and Migration Roadshow", pos: "50% 45%" },
  { src: "/images/scenes/audience.webp", caption: "Guests at a Jeewa Education event", pos: "50% 50%" },
  { src: "/images/scenes/branch-opening.webp", caption: "Opening of the Battaramulla office", pos: "50% 40%" },
];

function BookingDock() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("phone") || "").replace(/\s/g, "");
    if (!String(f.get("name") || "").trim()) return setErr("Please enter your name.");
    if (!/^\d{9,10}$/.test(phone)) return setErr("Please enter a mobile number with 9 or 10 digits, for example 77 123 4567.");
    setErr(null);
    setSent(true); // front-end only: nothing is sent anywhere until a backend is approved
  }

  return (
    <motion.div
      layout
      transition={{ layout: { duration: 0.6, ease } }}
      className={cn(
        "relative overflow-hidden bg-white text-ink shadow-[0_40px_80px_-30px_rgba(0,8,20,0.8)]",
        open ? "w-full rounded-[26px] sm:w-[400px]" : "w-auto rounded-full",
      )}
      style={{ borderRadius: open ? 26 : 999 }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {!open ? (
          <motion.button
            key="cta"
            type="button"
            onClick={() => setOpen(true)}
            className="font-display flex h-16 items-center gap-3 pl-7 pr-2 text-[17px] font-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            Book a free consultation
            <span className="grid size-12 place-items-center rounded-full bg-logo-red text-white">
              <ArrowRight className="size-5" />
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="form"
            className="p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.4 } }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-[22px] font-extrabold leading-tight tracking-tight">
                {sent ? "Thank you" : "Book your free consultation"}
              </h2>
              <button type="button" aria-label="Close" onClick={() => { setOpen(false); setSent(false); }} className="-mr-2 -mt-2 grid size-11 place-items-center rounded-full hover:bg-jeewa-50">
                <X className="size-5" />
              </button>
            </div>
            {sent ? (
              <div className="mt-3">
                <p className="flex items-start gap-3 text-[15.5px] leading-relaxed text-ink-soft">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-logo-green text-white"><Check className="size-4" /></span>
                  A Jeewa counsellor will contact you with the most useful next step.
                </p>
                <p className="mt-4 rounded-xl bg-jeewa-50 px-4 py-3 text-[13px] text-ink-soft">Concept preview: this form isn’t connected yet, so nothing was sent.</p>
              </div>
            ) : (
              <form className="mt-4 grid gap-3" onSubmit={submit} noValidate>
                <label className="grid gap-1.5 text-[14px] font-semibold">
                  Your name
                  <input name="name" autoComplete="name" className="h-12 rounded-xl border border-line bg-jeewa-50/60 px-4 text-[16px] font-normal outline-none transition focus:border-jeewa-600 focus:bg-white focus:ring-4 focus:ring-jeewa-600/10" />
                </label>
                <div className="grid gap-1.5">
                  <label htmlFor="bk-phone" className="text-[14px] font-semibold">Mobile number</label>
                  <span className="flex h-12 overflow-hidden rounded-xl border border-line bg-jeewa-50/60 transition focus-within:border-jeewa-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-jeewa-600/10">
                    <select name="cc" aria-label="Country code" className="border-r border-line bg-transparent pl-3 pr-1 text-[15px] font-semibold outline-none">
                      <option>+94</option>
                      <option>+61</option>
                    </select>
                    <input id="bk-phone" name="phone" inputMode="tel" autoComplete="tel-national" placeholder="77 123 4567" className="min-w-0 flex-1 bg-transparent px-3 text-[16px] font-normal outline-none" />
                  </span>
                </div>
                <label className="grid gap-1.5 text-[14px] font-semibold">
                  Where would you like to study?
                  <select name="dest" className="h-12 rounded-xl border border-line bg-jeewa-50/60 px-3 text-[16px] font-normal outline-none focus:border-jeewa-600">
                    {destinations.map((d) => <option key={d.slug}>{d.name}</option>)}
                  </select>
                </label>
                {err && <p role="alert" className="text-[14px] font-medium text-logo-red">{err}</p>}
                <button type="submit" className="font-display mt-1 h-13 rounded-full bg-logo-red py-3.5 text-[16px] font-bold text-white transition-colors hover:bg-logo-red-deep">
                  Request a call back
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function CinemaHero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.86]);
  const radius = useTransform(scrollYProgress, [0, 0.4], [0, reduce ? 0 : 36]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, reduce]);

  return (
    <div ref={ref} className="relative h-[100svh] min-h-[640px] bg-white">
      <motion.section
        aria-label="Jeewa Education"
        className="sticky top-0 h-[100svh] min-h-[640px] overflow-hidden bg-jeewa-950 text-white"
        style={{ scale, borderRadius: radius }}
      >
        {/* slides: clip-path wipe + slow Ken Burns */}
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 0 100%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 1 }}
            transition={{ duration: 1.3, ease: [0.77, 0, 0.18, 1] }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: reduce ? 1 : 1.14 }}
              animate={{ scale: 1 }}
              transition={{ duration: SLIDE_MS / 1000 + 1.5, ease: "linear" }}
            >
              <Image src={slides[i].src} alt="" fill loading="eager" sizes="100vw" className="object-cover" style={{ objectPosition: slides[i].pos }} />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* legibility: Jeewa navy from the lower left, never a flat grey */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,13,61,0.92)_0%,rgba(0,13,61,0.65)_38%,rgba(0,13,61,0.1)_70%),linear-gradient(0deg,rgba(0,8,20,0.85)_0%,rgba(0,8,20,0)_45%)]" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-jeewa-950/70 to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-jeewa-950/45 sm:hidden" />
        <motion.div aria-hidden className="absolute inset-0 bg-jeewa-950" style={{ opacity: dim }} />

        <div className="relative mx-auto flex h-full max-w-[1360px] flex-col px-4 pb-6 pt-[120px] sm:px-8 sm:pb-8 lg:pt-[150px]">
          <h1 className="font-display max-w-[13ch] text-[46px] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-[68px] lg:text-[88px]">
            {["Study in your", "dream country", "with Jeewa", "Education"].map((line, k) => (
              <span key={line} className="block overflow-hidden pb-1.5">
                <motion.span
                  className={cn("block", k >= 2 && "text-jeewa-200")}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 + k * 0.09, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-6 max-w-[42ch] text-[17px] leading-relaxed text-white/85 sm:text-[19px]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
          >
            23 years of excellence since 2003. Four offices in Sri Lanka and three of our own in Australia, beside you from first conversation to graduation.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-start gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
          >
            <div className="w-full sm:w-auto lg:absolute lg:bottom-[118px] lg:right-8 lg:z-10 lg:flex lg:justify-end">
              <BookingDock />
            </div>
            <a href={contact.hotline.href} className="inline-flex h-16 items-center gap-2.5 rounded-full px-6 font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm transition-colors hover:bg-white/10">
              <Phone className="size-4" /> {contact.hotline.label}
            </a>
          </motion.div>

          {/* slide controls with progress (Apple-style) */}
          <div
            className="mt-auto grid grid-cols-4 gap-3 sm:gap-6"
            role="tablist"
            aria-label="Photographs"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
          >
            {slides.map((s, k) => (
              <button
                key={s.src}
                role="tab"
                aria-selected={k === i}
                onClick={() => setI(k)}
                className="group min-h-11 text-left"
              >
                <span className="block h-[3px] overflow-hidden rounded-full bg-white/25">
                  {k === i && (
                    <motion.span
                      key={`${i}-${paused}`}
                      className="block h-full origin-left bg-white"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || reduce ? 1 : 1 }}
                      transition={{ duration: paused || reduce ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </span>
                <span className={cn("mt-3 hidden text-[13.5px] leading-snug transition-colors sm:block", k === i ? "text-white" : "text-white/55 group-hover:text-white/85")}>
                  {s.caption}
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}

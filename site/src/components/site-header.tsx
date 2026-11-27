"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { contact, nav } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Sticky header. Over a dark hero it starts transparent with the white logo,
 * then settles into a solid white bar with the colour logo once the page scrolls.
 */
export function SiteHeader({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || tone === "light";
  const onDark = !solid && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-out-quart)]",
          solid && !open
            ? "bg-white/90 shadow-[0_1px_0_var(--color-line),0_12px_32px_-24px_rgba(0,13,61,0.35)] backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[76px] max-w-[1360px] items-center gap-8 px-4 sm:px-8">
          <Link href="/" className="relative z-10 block h-12 w-[57px] shrink-0" aria-label="Jeewa Education home">
            <Image
              src="/images/logo-footer-trim.png"
              alt=""
              fill
              sizes="57px"
              loading="eager"
              className={cn("object-contain transition-opacity duration-500", onDark ? "opacity-100" : "opacity-0")}
            />
            <Image
              src="/images/logo-header-trim.png"
              alt=""
              fill
              sizes="57px"
              loading="eager"
              className={cn("object-contain transition-opacity duration-500", onDark ? "opacity-0" : "opacity-100")}
            />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-display rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors",
                  onDark ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-ink hover:bg-jeewa-50 hover:text-jeewa-600",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/online-consultancy"
            className="font-display ml-auto hidden h-12 items-center rounded-full bg-logo-red px-6 text-[15px] font-bold text-white shadow-[0_10px_24px_-12px_rgba(191,33,37,0.9)] transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-logo-red-deep sm:inline-flex lg:ml-2"
          >
            Free consultation
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "relative z-10 ml-auto grid size-12 place-items-center rounded-full transition-colors sm:ml-0 lg:hidden",
              onDark ? "bg-white/10 text-white" : "bg-jeewa-50 text-ink",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-jeewa-900 px-6 pb-10 pt-28 text-white lg:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 44px) 38px)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 44px) 38px)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 44px) 38px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display block border-b border-white/10 py-3.5 text-[26px] font-bold tracking-tight"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto grid gap-3">
              <Link href="/online-consultancy" className="font-display grid h-14 place-items-center rounded-full bg-logo-red text-[17px] font-bold">
                Book a free consultation
              </Link>
              <a href={contact.headOfficePhone.href} className="flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 font-semibold">
                <Phone className="size-4" /> Call {contact.headOfficePhone.label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

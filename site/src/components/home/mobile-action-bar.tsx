"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import { contact, whatsapp } from "@/content/site";

/** Phones only: the main action stays one tap away once the hero buttons scroll out of view. Hides at the booking form. */
export function MobileActionBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const book = document.getElementById("book");
    let pastHero = false;
    let atBook = false;
    const update = () => setShow(pastHero && !atBook);
    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.9;
      update();
    };
    const io = new IntersectionObserver(([e]) => {
      atBook = e.isIntersecting;
      update();
    });
    if (book) io.observe(book);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex gap-2">
            <Link href="#book" className="font-display grid h-12 flex-1 place-items-center rounded-full bg-logo-red text-[16px] font-bold text-white">
              Book a free consultation
            </Link>
            <a href={contact.headOfficePhone.href} aria-label={`Call ${contact.headOfficePhone.label}`} className="grid size-12 place-items-center rounded-full bg-jeewa-50 text-jeewa-700 ring-1 ring-line">
              <Phone className="size-5" />
            </a>
            {whatsapp && (
              <a href={`https://wa.me/${whatsapp}`} aria-label="Message us on WhatsApp" className="grid size-12 place-items-center rounded-full bg-[#1f8f4e] text-white">
                <MessageCircle className="size-5" />
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Past Australian Education Roadshows, one tab per edition. */
export function AerGallery({ years }: { years: { year: string; photos: string[] }[] }) {
  const [sel, setSel] = useState(0);
  const y = years[sel];
  return (
    <div>
      <div role="tablist" aria-label="Roadshow edition" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {years.map((x, i) => (
          <button
            key={x.year}
            role="tab"
            aria-selected={i === sel}
            aria-controls="aer-panel"
            onClick={() => setSel(i)}
            className={cn("font-display h-12 shrink-0 rounded-full px-5 text-[15.5px] font-semibold transition-colors", i === sel ? "bg-jeewa-600 text-white" : "bg-white text-jeewa-900 ring-1 ring-line hover:bg-jeewa-100")}
          >
            {x.year}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={y.year} id="aer-panel" role="tabpanel" aria-label={`Photos from the ${y.year} roadshow`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
        <ul
          className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
        >
          {y.photos.map((p, i) => (
            <li key={p} className={cn("relative overflow-hidden rounded-2xl bg-jeewa-100", i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[4/3]")}>
              <Image src={p} alt="" fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover" />
            </li>
          ))}
        </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

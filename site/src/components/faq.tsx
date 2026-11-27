"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** Accessible accordion: buttons with aria-expanded controlling labelled regions. */
export function Faq({ items, className }: { items: { question: string; answer: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <ul className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.question}>
            <h3>
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={on}
                aria-controls={`${base}-a${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="font-display flex w-full items-center justify-between gap-6 py-6 text-left text-[19px] font-bold leading-snug text-jeewa-900 sm:text-[21px]"
              >
                {it.question}
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-300", on ? "rotate-45 bg-jeewa-600 text-white" : "bg-jeewa-50 text-jeewa-700")}>
                  <Plus className="size-5" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`${base}-a${i}`}
                  role="region"
                  aria-labelledby={`${base}-q${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[64ch] pb-6 pr-14 text-[17px] leading-relaxed text-ink-soft">{it.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

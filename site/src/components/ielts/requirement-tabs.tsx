"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

type Req = { id: string; name: string; items: { title: string; body: string }[] };

/** English requirements by country, as an accessible tab set (arrow keys move between countries). */
export function RequirementTabs({ data }: { data: Req[] }) {
  const [sel, setSel] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const r = data[sel];
  const key = (e: React.KeyboardEvent, i: number) => {
    const n = data.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setSel(next);
    refs.current[next]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label="Destination" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {data.map((d, i) => (
          <button
            key={d.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`req-tab-${d.id}`}
            aria-selected={i === sel}
            aria-controls="req-panel"
            tabIndex={i === sel ? 0 : -1}
            onClick={() => setSel(i)}
            onKeyDown={(e) => key(e, i)}
            className={cn(
              "font-display h-12 shrink-0 rounded-full px-5 text-[15.5px] font-semibold transition-colors",
              i === sel ? "bg-white text-jeewa-900" : "bg-white/[0.08] text-white/85 ring-1 ring-white/15 hover:bg-white/15",
            )}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div id="req-panel" role="tabpanel" aria-labelledby={`req-tab-${r.id}`} className="mt-8 min-h-[220px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.dl
            key={r.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-4 md:grid-cols-2"
          >
            {r.items.map((it) => (
              <div key={it.title} className="rounded-[22px] bg-white/[0.06] p-6 ring-1 ring-white/12">
                <dt className="font-display text-[19px] font-bold text-white">{it.title}</dt>
                <dd className="mt-2 whitespace-pre-line text-[16.5px] leading-relaxed text-white/80">{it.body}</dd>
              </div>
            ))}
          </motion.dl>
        </AnimatePresence>
      </div>
    </div>
  );
}

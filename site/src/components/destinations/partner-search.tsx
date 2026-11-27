"use client";

import Image from "next/image";
import { useDeferredValue, useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import type { Institute } from "@/lib/data";

/** Every partner institution for a destination, filterable by name (same list as the live site). */
export function PartnerSearch({ institutes, country }: { institutes: Institute[]; country: string }) {
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);
  const shown = useMemo(() => {
    const s = dq.trim().toLowerCase();
    return s ? institutes.filter((i) => i.name.toLowerCase().includes(s)) : institutes;
  }, [dq, institutes]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="relative block w-full max-w-[420px]">
          <span className="sr-only">Find a partner university in {country}</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Find a partner university"
            className="h-13 w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-5 text-[16px] outline-none transition focus:border-jeewa-600 focus:ring-4 focus:ring-jeewa-600/10"
          />
        </label>
        <p className="text-[15px] text-ink-soft" aria-live="polite">
          {shown.length} of {institutes.length} institutions
        </p>
      </div>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <li key={i.name}>
            <a
              href={i.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 rounded-2xl bg-white p-3 pr-5 ring-1 ring-line transition-shadow hover:shadow-[0_20px_40px_-28px_rgba(0,13,61,0.6)]"
            >
              <span className="relative grid h-16 w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-jeewa-50/60">
                {i.image && <Image src={i.image} alt="" fill sizes="96px" className="object-contain p-1.5" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-display block text-[16px] font-bold leading-snug text-jeewa-900">{i.name}</span>
                {i.provider && <span className="mt-0.5 block text-[12.5px] uppercase tracking-wide text-ink-soft">{i.provider}</span>}
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-jeewa-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              <span className="sr-only">(opens the university’s website)</span>
            </a>
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="mt-8 rounded-2xl bg-jeewa-50 px-5 py-4 text-[16px] text-ink-soft">
          No partner institution matches “{q}”. Ask a counsellor: we may still be able to help with your preferred university.
        </p>
      )}
    </div>
  );
}

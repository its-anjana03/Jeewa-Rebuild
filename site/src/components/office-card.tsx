import { Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export type Office = { name: string; note?: string; address: string; email: string; phones: { label: string; href: string }[] };

/** Office with click-to-call, email and a Google Maps link (no embedded map, so the page stays light on mobile data). */
export function OfficeCard({ office, abn, className }: { office: Office; abn?: string; className?: string }) {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Jeewa Education ${office.name.replace("Jeewa ", "")} ${office.address}`)}`;
  return (
    <article className={cn("flex flex-col rounded-[24px] bg-white p-6 ring-1 ring-line", className)}>
      <h3 className="font-display text-[22px] font-bold tracking-tight text-jeewa-900">
        {office.name}
        {office.note && <span className="ml-2 align-middle text-[13px] font-semibold text-jeewa-600">{office.note}</span>}
      </h3>
      <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{office.address}</p>
      {abn && <p className="mt-1 text-[14px] text-ink-soft">ABN: {abn}</p>}
      <ul className="mb-auto mt-5 grid gap-1 text-[16px]">
        {office.phones.map((p) => (
          <li key={p.href}>
            <a href={p.href} className="inline-flex min-h-11 items-center gap-3 font-semibold text-jeewa-900 hover:text-jeewa-600">
              <Phone className="size-[18px] text-jeewa-600" aria-hidden /> {p.label}
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${office.email}`} className="inline-flex min-h-11 items-center gap-3 font-semibold text-jeewa-900 [overflow-wrap:anywhere] hover:text-jeewa-600">
            <Mail className="size-[18px] shrink-0 text-jeewa-600" aria-hidden /> {office.email}
          </a>
        </li>
      </ul>
      <a
        href={maps}
        target="_blank"
        rel="noopener noreferrer"
        className="font-display mt-5 inline-flex h-12 w-fit items-center gap-2 rounded-full px-5 text-[15px] font-bold text-jeewa-700 ring-1 ring-line hover:bg-jeewa-50"
      >
        <MapPin className="size-[18px]" aria-hidden /> Open in Google Maps
      </a>
    </article>
  );
}

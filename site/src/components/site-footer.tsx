import Image from "next/image";
import Link from "next/link";
import { contact, nav, offices, socials } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-jeewa-950 pb-28 pt-20 text-white lg:pb-12">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="flex items-center gap-6">
            <div className="relative h-[64px] w-[76px]">
              <Image src="/images/logo-footer-trim.png" alt="Jeewa Education" fill sizes="76px" className="object-contain" />
            </div>
            <p className="font-display max-w-[16ch] text-[28px] font-extrabold leading-[1.05] tracking-tight sm:text-[34px]">
              Build your tomorrow with Jeewa Education
            </p>
          </div>
          <Link href="/#book" className="font-display inline-flex h-14 items-center rounded-full bg-logo-red px-7 text-[16px] font-bold hover:bg-logo-red-deep">
            Book a free consultation
          </Link>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_0.7fr_0.7fr]">
          <OfficeList title="Sri Lanka" list={offices.sriLanka} />
          <OfficeList title="Australia" list={offices.australia} />
          <div>
            <h3 className="font-display text-[15px] font-bold text-white/60">Menu</h3>
            <ul className="mt-4 grid gap-1">
              {[{ label: "Home", href: "/" }, ...nav].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-10 items-center text-[15.5px] text-white/85 hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-[15px] font-bold text-white/60">Follow us</h3>
            <ul className="mt-4 grid gap-1">
              {socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-[15.5px] text-white/85 hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={contact.email.href} className="mt-6 inline-flex min-h-10 items-center text-[15.5px] font-semibold underline decoration-white/30">
              {contact.email.label}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-[14px] text-white/55">
          <p>Jeewa Education © 2026. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="inline-flex min-h-10 items-center hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="inline-flex min-h-10 items-center hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function OfficeList({ title, list }: { title: string; list: typeof offices.sriLanka }) {
  return (
    <div>
      <h3 className="font-display text-[15px] font-bold text-white/60">{title}</h3>
      <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 2xl:grid-cols-2">
        {list.map((o) => (
          <li key={o.name} className="text-[14.5px] leading-relaxed">
            <p className="font-display text-[16px] font-bold text-white">
              {o.name}
              {"note" in o && o.note ? <span className="ml-2 text-[12.5px] font-semibold text-jeewa-300">{o.note}</span> : null}
            </p>
            <p className="mt-1 text-white/65">{o.address}</p>
            <p className="mt-1 flex flex-wrap gap-x-3">
              {o.phones.map((p) => (
                <a key={p.href} href={p.href} className="inline-flex min-h-9 items-center text-white/90 hover:text-white">
                  {p.label}
                </a>
              ))}
            </p>
            <a href={`mailto:${o.email}`} className="inline-flex min-h-9 items-center [overflow-wrap:anywhere] text-white/65 hover:text-white">
              {o.email}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

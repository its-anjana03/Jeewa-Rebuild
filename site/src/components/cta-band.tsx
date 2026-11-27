import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { contact } from "@/content/site";

/** The closing call to action used on inner pages (copy from the live site). */
export function CtaBand() {
  return (
    <section className="bg-white px-4 pb-24 pt-4 sm:px-8 sm:pb-28">
      <div
        className="mx-auto flex max-w-[1360px] flex-col gap-8 overflow-hidden rounded-[32px] px-6 py-12 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-end lg:justify-between"
        style={{ background: "radial-gradient(60% 90% at 100% 0%, rgba(77,140,230,0.45), transparent 70%), linear-gradient(160deg, #0a4cb4 0%, #0041a3 35%, #002770 100%)" }}
      >
        <div>
          <h2 className="font-display max-w-[14ch] text-[36px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[52px]">Start your journey today</h2>
          <p className="mt-4 max-w-[46ch] text-[17.5px] leading-relaxed text-white/85">
            Book a free consultation, a Jeewa counsellor will contact you with the most useful next step.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/online-consultancy" className="font-display group inline-flex h-14 items-center gap-3 rounded-full bg-logo-red pl-7 pr-2 text-[16.5px] font-bold text-white transition-colors hover:bg-logo-red-deep">
            Book a free consultation
            <span className="grid size-10 place-items-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-[18px]" />
            </span>
          </Link>
          <a href={contact.headOfficePhone.href} className="inline-flex h-14 items-center gap-2.5 rounded-full px-6 font-semibold ring-1 ring-white/30 hover:bg-white/10">
            <Phone className="size-4" /> {contact.headOfficePhone.label}
          </a>
        </div>
      </div>
    </section>
  );
}

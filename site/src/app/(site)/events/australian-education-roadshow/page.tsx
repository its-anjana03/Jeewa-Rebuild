import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { AerGallery } from "@/components/events/aer-gallery";
import { aerPage as ap } from "@/lib/data";

export const metadata: Metadata = {
  title: "Australian Education Roadshow",
  description: "The Jeewa Australian Education Roadshow: a free event where Sri Lankan students meet Australian university representatives across the country.",
  alternates: { canonical: "/events/australian-education-roadshow" },
};

export default function AerPage() {
  return (
    <>
      <PageHero
        title="Australian Education Roadshow"
        intro="Witness the world with the Australian Education Roadshow: a free event where students meet Australian universities face to face."
        image={ap.heroImage}
        imageAlt="Australian Education Roadshow banner with the Sydney skyline and the Harbour Bridge"
        crumbs={[{ label: "Events", href: "/events" }, { label: "Australian Education Roadshow" }]}
      />

      <section className="bg-white py-20 sm:py-28" aria-labelledby="intro-h">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h2 id="intro-h" className="font-display max-w-[16ch] text-[34px] font-extrabold leading-[1.05] tracking-tight text-jeewa-900 sm:text-[46px]">
              Meet universities without leaving Sri Lanka
            </h2>
            <div className="mt-6 grid max-w-[66ch] gap-4 text-[17px] leading-relaxed text-ink-soft">
              {ap.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {ap.introImages.map((src, i) =>
              src ? (
                <div key={src} className={"relative overflow-hidden rounded-[24px] " + (i === 0 ? "aspect-[3/4]" : "mt-10 aspect-[3/4]")}>
                  <Image src={src} alt={i === 0 ? "Handshake between education partners at the Australian Education Roadshow" : "Jeewa Education roadshow booth with university banners"} fill sizes="25vw" className="object-cover" />
                </div>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <section className="bg-jeewa-50 py-20 sm:py-28" aria-labelledby="past-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="past-h" title="Discover our past AER events" intro="Photos from each edition of the roadshow." />
          <div className="mt-10">
            <AerGallery years={ap.years} />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28" aria-labelledby="unis-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="unis-h" title="Partnered universities" intro={`${ap.partners.length} institutions have joined the roadshow.`} />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ap.partners.map((p) => (
              <li key={p.name} className="relative grid h-24 place-items-center rounded-2xl bg-white ring-1 ring-line">
                {p.image && (
                  <span className="relative block h-16 w-[80%]">
                    <Image src={p.image} alt={p.name} fill sizes="180px" className="object-contain" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

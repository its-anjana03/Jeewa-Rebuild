import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Scholarships } from "@/components/home/scholarships";
import { scholarshipsPage as sp } from "@/lib/data";

export const metadata: Metadata = {
  title: "Scholarships",
  description: "University and merit scholarships for Sri Lankan students. See recent scholarship results and partner institution programmes with Jeewa Education.",
  alternates: { canonical: "/scholarships" },
};

export default function ScholarshipsPage() {
  return (
    <>
      <PageHero
        title="University & merit scholarships for Sri Lankan students"
        intro="There are many scholarships available to assist you financially with your studies in Australia. Our team can help you to find out the scholarships offered by various Australian Education providers, based on your academic merit."
        image={sp.heroImage}
        imageAlt="Graduation cap and diploma held in celebration"
        crumbs={[{ label: "Scholarships" }]}
      >
        <a href="#scholarship-programs" className="font-display inline-flex h-14 items-center rounded-full bg-white px-7 text-[16.5px] font-bold text-jeewa-900 hover:bg-jeewa-100">
          Find a scholarship programme
        </a>
      </PageHero>

      <Scholarships />

      <section id="scholarship-programs" className="scroll-mt-24 bg-white py-20 sm:py-28" aria-labelledby="prog-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="prog-h" title="Partial and full scholarships offered by partner institutions" intro="Popular programmes our counsellors help students apply for. Eligibility depends on your results and course, so ask us which ones you qualify for." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sp.programs.map((p) => (
              <li key={p.university + p.title} className="flex flex-col rounded-[24px] bg-jeewa-50 p-6 ring-1 ring-line">
                <span className="relative grid h-24 place-items-center rounded-2xl bg-white ring-1 ring-line">
                  {p.image && (
                    <span className="relative block h-16 w-[70%]">
                      <Image src={p.image} alt={p.university} fill sizes="200px" className="scale-[1.45] object-contain" />
                    </span>
                  )}
                </span>
                <h3 className="font-display mt-5 text-[21px] font-bold leading-tight tracking-tight text-jeewa-900">{p.title}</h3>
                <p className="mt-1 text-[15.5px] text-ink-soft">{p.university}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, Globe, GraduationCap, Stamp } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { JourneyScroll } from "@/components/cinema/journey-scroll";
import { StudentStories } from "@/components/wall/student-stories";
import { servicesPage as sp } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Jeewa Education services for study planning, university applications, visa document support, scholarship guidance and onshore student care.",
  alternates: { canonical: "/services" },
};

const icons: Record<string, typeof BookOpen> = { "book-open": BookOpen, "file-text": FileText, stamp: Stamp, "graduation-cap": GraduationCap, globe: Globe };

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our services" intro={sp.intro} image={sp.heroImage} imageAlt="Graduates tossing caps into the air" crumbs={[{ label: "Services" }]} />

      <section className="bg-white py-20 sm:py-28" aria-label="What we do">
        <ul className="mx-auto grid max-w-[1360px] gap-4 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-6">
          {sp.services.map((s, i) => {
            const Icon = icons[s.iconName] ?? BookOpen;
            return (
              <li key={s.title} className={"rounded-[24px] bg-jeewa-50 p-7 ring-1 ring-line lg:col-span-2 " + (i === 3 ? "lg:col-start-2" : "")}>
                <span className="grid size-12 place-items-center rounded-2xl bg-jeewa-600 text-white">
                  <Icon className="size-6" />
                </span>
                <h2 className="font-display mt-6 text-[23px] font-bold tracking-tight text-jeewa-900">{s.title}</h2>
                <p className="mt-2 text-[16.5px] leading-relaxed text-ink-soft">{s.body}</p>
                <Link href="/contact" className="font-display mt-5 inline-flex min-h-11 items-center gap-1.5 font-bold text-jeewa-600 hover:underline">
                  Ask about {s.title.toLowerCase()} <ArrowUpRight className="size-4" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <JourneyScroll />
      <StudentStories />

      <section className="bg-white py-20 sm:py-28" aria-labelledby="faq-h">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <SectionHeading id="faq-h" title="Answers to your questions" className="lg:grid-cols-1" />
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[28px]">
              <Image src={sp.faqImage ?? ""} alt="Graduates celebrating after completing their studies" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <dl className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line">
                <div className="bg-white p-4">
                  <dt className="text-[13.5px] text-ink-soft">Students who completed their studies</dt>
                  <dd className="font-display mt-1 text-[28px] font-extrabold text-jeewa-900">6000+ alumni</dd>
                </div>
                <div className="bg-white p-4">
                  <dt className="text-[13.5px] text-ink-soft">Offices in Sri Lanka and Australia</dt>
                  <dd className="font-display mt-1 text-[28px] font-extrabold text-jeewa-900">7 branches</dd>
                </div>
              </dl>
            </div>
          </div>
          <Faq items={sp.faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CloudSun, GraduationCap, Heart, Target, Wallet } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { destinationPages, destinationsOverview as ov } from "@/lib/data";
import { destinations } from "@/content/site";

export const metadata: Metadata = {
  title: "Study Destinations",
  description: "Compare study destinations with Jeewa Education: Australia, New Zealand, the United Kingdom, Canada, Malaysia and Singapore.",
  alternates: { canonical: "/destinations" },
};

const stepIcons = [Target, Wallet, GraduationCap, CloudSun, Heart, Briefcase];

export default function DestinationsPage() {
  const cards = destinations.map((d) => ({
    ...d,
    advantage: ov.comparison.find((c) => c.href === `/destinations/${d.slug}`)?.advantage ?? "",
    page: destinationPages.list.find((p) => p.slug === d.slug),
  }));

  return (
    <>
      <PageHero
        title="Choose the global study destination"
        intro="Making the world your stage. Compare six countries, then talk to a counsellor about the one that fits your goals and budget."
        image={ov.heroImage}
        imageAlt="Landmarks from around the world"
        crumbs={[{ label: "Destinations" }]}
      />

      <section className="bg-white py-20 sm:py-28" aria-label="Destinations">
        <ul className="mx-auto grid max-w-[1360px] gap-4 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.slug}>
              <Link href={`/destinations/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-jeewa-900 text-white sm:aspect-[4/4.6]">
                <Image
                  src={c.page?.heroImage ?? c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-jeewa-950/90 via-jeewa-950/25 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-7">
                  <span className="font-display block text-[34px] font-extrabold tracking-tight">{c.name}</span>
                  <span className="mt-1 block text-[16px] text-white/85">{c.advantage}</span>
                  <span className="mt-4 flex items-center justify-between text-[14.5px] text-white/80">
                    <span>Intakes: {c.intakes}</span>
                    <span className="grid size-11 place-items-center rounded-full bg-white text-jeewa-900 transition-transform group-hover:-translate-y-0.5">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* comparison */}
      <section className="bg-jeewa-50 py-20 sm:py-28" aria-labelledby="cmp-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="cmp-h" title="Quick comparison" intro={`Key advantages, popular study areas and intakes at a glance. Last updated ${ov.comparisonUpdated}.`} />
          <div className="mt-10 overflow-hidden rounded-[24px] bg-white ring-1 ring-line">
            <table className="w-full text-left text-[16px]">
              <caption className="sr-only">Comparison of study destinations</caption>
              <thead className="hidden bg-jeewa-900 text-white md:table-header-group">
                <tr>
                  {["Country", "Key advantage", "Popular study areas", "Intakes", ""].map((h) => (
                    <th key={h} scope="col" className="font-display px-6 py-4 text-[14px] font-bold">
                      {h || <span className="sr-only">Link</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ov.comparison.map((r) => (
                  <tr key={r.country} className="grid gap-1 px-5 py-5 md:table-row md:p-0">
                    <th scope="row" className="font-display text-[19px] font-bold text-jeewa-900 md:px-6 md:py-5">
                      {r.country}
                    </th>
                    <td className="text-ink md:px-6 md:py-5">
                      <span className="text-ink-soft md:hidden">Key advantage: </span>
                      {r.advantage}
                    </td>
                    <td className="text-ink md:px-6 md:py-5">
                      <span className="text-ink-soft md:hidden">Popular areas: </span>
                      {r.areas}
                    </td>
                    <td className="font-semibold text-ink md:px-6 md:py-5">
                      <span className="font-normal text-ink-soft md:hidden">Intakes: </span>
                      {r.intakes}
                    </td>
                    <td className="md:px-6 md:py-5">
                      <Link href={r.href} className="font-display inline-flex min-h-11 items-center gap-1 font-bold text-jeewa-600 hover:underline">
                        Open {r.country} <ArrowUpRight className="size-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* how to choose */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="choose-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="choose-h" title="How to choose your study destination" intro="Six things to weigh before you decide. We go through each of them with you in your consultation." />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {ov.chooseSteps.map((s, i) => {
              const Icon = stepIcons[i] ?? Target;
              return (
                <li key={s.title} className="border-t-2 border-jeewa-600 pt-6">
                  <Icon className="size-7 text-jeewa-600" aria-hidden />
                  <h3 className="font-display mt-4 text-[22px] font-bold tracking-tight text-jeewa-900">{s.title}</h3>
                  <p className="mt-2 text-[16.5px] leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ + help */}
      <section id="help" className="scroll-mt-24 bg-jeewa-50 py-20 sm:py-28" aria-labelledby="faq-h">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="faq-h" className="font-display text-[36px] font-extrabold leading-[1.02] tracking-tight text-jeewa-900 sm:text-[48px]">
              Answers to your questions
            </h2>
            <div className="mt-8 rounded-[24px] bg-jeewa-900 p-7 text-white">
              <h3 className="font-display text-[22px] font-bold">Need help choosing?</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {ov.helpServices.map((s) => (
                  <li key={s} className="rounded-full bg-white/10 px-4 py-2 text-[14.5px] font-semibold">
                    {s}
                  </li>
                ))}
              </ul>
              <Link href="/online-consultancy" className="font-display mt-6 inline-flex h-12 items-center rounded-full bg-logo-red px-6 font-bold hover:bg-logo-red-deep">
                Book a free consultation
              </Link>
            </div>
          </div>
          <Faq items={ov.faqs} />
        </div>
      </section>

      <div className="h-20 bg-white sm:h-24" />
      <CtaBand />
    </>
  );
}

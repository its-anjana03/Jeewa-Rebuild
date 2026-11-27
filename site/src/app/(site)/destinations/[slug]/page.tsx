import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import { ArrowRight, ArrowUpRight, Building2, Compass, GraduationCap, LayoutGrid } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { PartnerSearch } from "@/components/destinations/partner-search";
import { destinationPages, getDestination } from "@/lib/data";

export function generateStaticParams() {
  return destinationPages.list.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const d = getDestination((await params).slug);
  if (!d) return {};
  return {
    title: `Study in ${d.name}`,
    description: `Study in ${d.name} with Jeewa Education: intakes, entry requirements, ${d.institutes.length} partner institutions and a free consultation.`,
    alternates: { canonical: `/destinations/${d.slug}` },
    openGraph: { images: d.heroImage ? [d.heroImage] : undefined },
  };
}

const icons: Record<string, typeof Compass> = { compass: Compass, building: Building2, grid: LayoutGrid };

export default function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Destination params={params} />
    </Suspense>
  );
}

async function Destination({ params }: { params: PageProps<"/destinations/[slug]">["params"] }) {
  const d = getDestination((await params).slug);
  if (!d) notFound();
  const others = destinationPages.list.filter((x) => x.slug !== d.slug);

  return (
    <>
      <PageHero
        title={d.heroTitle}
        intro={d.overview.body}
        image={d.heroImage}
        imageAlt={d.heroAlt}
        crumbs={[{ label: "Destinations", href: "/destinations" }, { label: d.name }]}
      >
        <Link href="/online-consultancy" className="font-display group inline-flex h-14 items-center gap-3 rounded-full bg-logo-red pl-7 pr-2 text-[16.5px] font-bold text-white hover:bg-logo-red-deep">
          Book your free consultation
          <span className="grid size-10 place-items-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="size-[18px]" />
          </span>
        </Link>
      </PageHero>

      {/* key facts */}
      <section aria-label={`${d.name} at a glance`} className="border-b border-line bg-white">
        <dl className="mx-auto grid max-w-[1360px] grid-cols-2 lg:grid-cols-4">
          {d.facts.map((f, i) => (
            <div key={f.label} className={"px-4 py-8 sm:px-8 " + (i % 2 === 1 ? "border-l border-line " : "") + (i >= 2 ? "border-t border-line lg:border-t-0 " : "") + (i === 2 ? "lg:border-l " : "")}>
              <dt className="text-[14px] font-semibold text-ink-soft">{f.label}</dt>
              <dd className="font-display mt-1.5 text-[20px] font-bold leading-snug text-jeewa-900 sm:text-[24px]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* why study */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="why-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="why-h" title={d.overview.title} intro={d.aboutSubtitle ? `${d.aboutSubtitle}.` : undefined} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {d.overview.cards.map((c) => {
              const Icon = icons[c.icon ?? ""] ?? Compass;
              const href = c.href === "#institutes" ? "#institutes" : c.href ?? undefined;
              return (
                <li key={c.title} className="rounded-[24px] bg-jeewa-50 p-7 ring-1 ring-line">
                  <span className="grid size-12 place-items-center rounded-2xl bg-jeewa-600 text-white">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="font-display mt-6 text-[22px] font-bold tracking-tight text-jeewa-900">{c.title}</h3>
                  <p className="mt-2 text-[16.5px] leading-relaxed text-ink-soft">{c.body}</p>
                  {href && (
                    <Link href={href} className="font-display mt-5 inline-flex min-h-11 items-center gap-1.5 font-bold text-jeewa-600 hover:underline">
                      {href === "#institutes" ? "See partner institutions" : `More on ${c.title.toLowerCase()}`} <ArrowUpRight className="size-4" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* entry requirements */}
      <section className="bg-jeewa-900 py-20 text-white sm:py-28" aria-labelledby="req-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="req-h" light title="Minimum entry requirements" intro={`What you typically need to apply for undergraduate study in ${d.name}. Your counsellor will confirm the exact requirements for your course.`} />
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {d.requirements.map((r) => (
              <div key={r.category} className="rounded-[24px] bg-white/[0.06] p-7 ring-1 ring-white/12">
                <h3 className="font-display text-[24px] font-bold">{r.category}</h3>
                <dl className="mt-5 divide-y divide-white/10">
                  {r.items.map((it) => (
                    <div key={it.title + it.detail} className="py-4">
                      <dt className="font-display text-[17px] font-semibold text-jeewa-200">{it.title}</dt>
                      <dd className="mt-1 text-[16.5px] leading-relaxed text-white/85">{it.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* scholarships */}
      <section className="bg-white py-20 sm:py-24" aria-labelledby="sch-h">
        <div className="mx-auto grid max-w-[1360px] items-center gap-8 px-4 sm:px-8 lg:grid-cols-[auto_1fr_auto]">
          <span className="grid size-16 place-items-center rounded-2xl bg-logo-red text-white">
            <GraduationCap className="size-8" />
          </span>
          <div>
            <h2 id="sch-h" className="font-display text-[30px] font-extrabold tracking-tight text-jeewa-900 sm:text-[36px]">
              Popular scholarships for high achievers
            </h2>
            <p className="mt-2 max-w-[70ch] text-[17px] leading-relaxed text-ink-soft">{d.scholarshipsBody}</p>
          </div>
          <Link href="/scholarships" className="font-display inline-flex h-12 items-center gap-1.5 rounded-full px-6 font-bold text-jeewa-700 ring-1 ring-line hover:bg-jeewa-50">
            See scholarships <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* partner institutions */}
      <section id="institutes" className="scroll-mt-24 bg-jeewa-50 py-20 sm:py-28" aria-labelledby="inst-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="inst-h" title={`Partner universities in ${d.name}`} intro="Each link opens the institution’s own website. Ask your counsellor which ones fit your results and budget." />
          <div className="mt-10">
            <PartnerSearch institutes={d.institutes} country={d.name} />
          </div>
        </div>
      </section>

      {/* about jeewa */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="about-h">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 id="about-h" className="font-display text-[34px] font-extrabold leading-[1.05] tracking-tight text-jeewa-900 sm:text-[44px]">
              About Jeewa Education
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{destinationPages.aboutBody}</p>
            <Link href="/about" className="font-display mt-6 inline-flex min-h-11 items-center gap-1.5 font-bold text-jeewa-600 hover:underline">
              More about Jeewa <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src="/images/scenes/anniversary.webp" alt="Jeewa Education 20th anniversary celebration" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* other destinations */}
      <section className="bg-white pb-20" aria-labelledby="other-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <h2 id="other-h" className="font-display text-[22px] font-bold text-jeewa-900">Other destinations</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/destinations/${o.slug}`} className="font-display inline-flex h-12 items-center rounded-full bg-jeewa-50 px-5 text-[15.5px] font-semibold text-jeewa-900 ring-1 ring-line hover:bg-jeewa-100">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { EnquiryForm } from "@/components/enquiry-form";
import { OfficeCard } from "@/components/office-card";
import { offices, onshore } from "@/content/site";
import { onshorePage as op } from "@/lib/data";

export const metadata: Metadata = {
  title: "Students in Australia",
  description: "Onshore support from Jeewa Education’s Brisbane, Melbourne and Perth offices: student health cover, travel, accommodation and airport pickups.",
  alternates: { canonical: "/students-in-australia" },
};

export default function StudentsInAustraliaPage() {
  return (
    <>
      <PageHero
        title="Students in Australia"
        intro={op.intro}
        image={op.heroImage}
        imageAlt="Sydney Harbour Bridge and city skyline at sunset"
        crumbs={[{ label: "Students in Australia" }]}
      >
        <a href="#onshore-request" className="font-display inline-flex h-14 items-center rounded-full bg-logo-red px-7 text-[16.5px] font-bold text-white hover:bg-logo-red-deep">
          Request onshore support
        </a>
      </PageHero>

      <section id="onshore-services" className="bg-white py-20 sm:py-28" aria-labelledby="svc-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="svc-h" title="Our onshore services" intro="Through our partners we help with the essentials of settling in." />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {onshore.map((s) => (
              <li key={s.brand} className="overflow-hidden rounded-[24px] bg-jeewa-50 ring-1 ring-line">
                <div className="relative aspect-[4/3]">
                  <Image src={s.image} alt={`${s.brand}: ${s.title}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  <span className="font-display absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-bold text-jeewa-900">{s.brand}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-[22px] font-bold tracking-tight text-jeewa-900">{s.title}</h3>
                  <a href="#onshore-request" className="font-display mt-3 inline-flex min-h-11 items-center font-bold text-jeewa-600 hover:underline">
                    Request this service
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-jeewa-50 py-20 sm:py-28" aria-labelledby="dir-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="dir-h" title="Australian office directory" intro="Drop in, call or email the team nearest you." />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {offices.australia.map((o) => (
              <OfficeCard key={o.name} office={o} abn="14 604 766 985" />
            ))}
          </div>
        </div>
      </section>

      <section id="onshore-request" className="scroll-mt-24 bg-white py-20 sm:py-28" aria-labelledby="req-h">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="req-h" className="font-display max-w-[12ch] text-[36px] font-extrabold leading-[1.02] tracking-tight text-jeewa-900 sm:text-[50px]">
              Onshore request form
            </h2>
            <p className="mt-5 max-w-[42ch] text-[17.5px] leading-relaxed text-ink-soft">Already in Australia? Tell us what you need and the nearest Jeewa office will get in touch.</p>
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-[28px] lg:block">
              <Image src={op.formImage ?? ""} alt="" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <EnquiryForm
            submitLabel="Send request"
            fields={[
              { kind: "text", name: "name", label: "Your name", required: true, autoComplete: "name" },
              { kind: "phone", name: "phone", label: "Mobile number", required: true },
              { kind: "text", name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
              { kind: "text", name: "address", label: "Current Australian address", autoComplete: "street-address" },
              { kind: "choice", name: "service", label: "Service needed", options: op.serviceOptions },
              { kind: "textarea", name: "message", label: "How can we help you? (optional)" },
            ]}
          />
        </div>
      </section>
    </>
  );
}

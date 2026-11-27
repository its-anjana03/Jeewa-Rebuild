import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { EnquiryForm } from "@/components/enquiry-form";
import { OfficeCard } from "@/components/office-card";
import { contact, offices } from "@/content/site";
import { contactPage as cp } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Visit a Jeewa Education office in Sri Lanka or Australia, call us, or send a message. Our counsellors will help with the next step.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        intro={
          <>
            Call our head office on{" "}
            <a href={contact.headOfficePhone.href} className="font-semibold text-white underline decoration-white/40">
              {contact.headOfficePhone.label}
            </a>
            , visit any of our seven offices, or send us a message below.
          </>
        }
        crumbs={[{ label: "Contact" }]}
      >
        <a href="#enquiry" className="font-display inline-flex h-14 items-center rounded-full bg-logo-red px-7 text-[16.5px] font-bold text-white hover:bg-logo-red-deep">
          Send a message
        </a>
      </PageHero>

      <section className="bg-jeewa-50 py-20 sm:py-24" aria-labelledby="lk-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="lk-h" title="Sri Lankan office directory" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {offices.sriLanka.map((o) => (
              <OfficeCard key={o.name} office={o} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="au-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="au-h" title="Australian office directory" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {offices.australia.map((o) => (
              <OfficeCard key={o.name} office={o} abn="14 604 766 985" className="bg-jeewa-50" />
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 bg-jeewa-50 py-20 sm:py-28" aria-labelledby="form-h">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="form-h" className="font-display max-w-[12ch] text-[36px] font-extrabold leading-[1.02] tracking-tight text-jeewa-900 sm:text-[50px]">
              We’re just a message away
            </h2>
            <p className="mt-5 max-w-[42ch] text-[17.5px] leading-relaxed text-ink-soft">Choose your nearest office and a counsellor there will reply.</p>
          </div>
          <EnquiryForm
            submitLabel="Get in touch"
            fields={[
              { kind: "text", name: "name", label: "Your name", required: true, autoComplete: "name" },
              { kind: "phone", name: "phone", label: "Mobile number", required: true },
              { kind: "text", name: "email", label: "Email (optional)", type: "email", autoComplete: "email" },
              { kind: "select", name: "office", label: "Preferred nearby office", options: cp.nearbyOffices, required: true },
              { kind: "text", name: "subject", label: "Subject", wide: true },
              { kind: "textarea", name: "message", label: "How can we help you?", required: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}

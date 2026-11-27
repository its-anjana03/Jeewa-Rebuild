import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { EnquiryForm } from "@/components/enquiry-form";
import { destinations } from "@/content/site";
import { contactPage as cp } from "@/lib/data";

export const metadata: Metadata = {
  title: "Free Online Consultation",
  description: "Book a free online consultation with a Jeewa Education counsellor. Tell us your goals and we will contact you with the most useful next step.",
  alternates: { canonical: "/online-consultancy" },
};

export default function OnlineConsultancyPage() {
  return (
    <>
      <PageHero
        title="Online guidance made simple"
        intro="Book a free consultation, a Jeewa counsellor will contact you with the most useful next step."
        crumbs={[{ label: "Online consultancy" }]}
      />
      <section id="book" className="scroll-mt-24 bg-jeewa-50 py-16 sm:py-24" aria-label="Book a free consultation">
        <div className="mx-auto grid max-w-[1360px] items-start gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 className="font-display text-[30px] font-extrabold tracking-tight text-jeewa-900 sm:text-[38px]">What happens next</h2>
            <ul className="mt-6 grid gap-4 text-[17px] text-ink-soft">
              {[
                "A counsellor reviews your goals, budget and study level.",
                "We compare destinations, courses, institutions and intakes for you.",
                "You get a clear next step, by phone or online. The consultation is free.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-jeewa-600 text-white">
                    <Check className="size-4" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            {cp.consultImage && (
              <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[28px] lg:block">
                <Image src={cp.consultImage} alt="" fill sizes="40vw" className="object-cover" />
              </div>
            )}
          </div>
          <EnquiryForm
            submitLabel="Send request"
            fields={[
              { kind: "text", name: "name", label: "Your name", required: true, autoComplete: "name" },
              { kind: "phone", name: "phone", label: "Mobile number", required: true },
              { kind: "text", name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
              { kind: "text", name: "address", label: "Address (optional)", autoComplete: "street-address" },
              { kind: "choice", name: "background", label: "Education background", options: ["Undergraduate", "Postgraduate", "Other"] },
              { kind: "select", name: "destination", label: "Preferred study destination", options: destinations.map((d) => d.name), required: true },
              { kind: "textarea", name: "message", label: "How can we help you? (optional)" },
            ]}
          />
        </div>
      </section>
    </>
  );
}

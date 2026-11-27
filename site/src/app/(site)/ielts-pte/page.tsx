import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Laptop, PenLine } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { EnquiryForm } from "@/components/enquiry-form";
import { RequirementTabs } from "@/components/ielts/requirement-tabs";
import { ieltsPage as ip } from "@/lib/data";

export const metadata: Metadata = {
  title: "IELTS & PTE",
  description: "Master IELTS and PTE with Jeewa Education: proven academic coaching tailored for Sri Lankan students, in person in Kandy and Battaramulla or online.",
  alternates: { canonical: "/ielts-pte" },
};

export default function IeltsPage() {
  const [first, second, ...rest] = ip.paragraphs;
  return (
    <>
      <PageHero
        title="Master IELTS & PTE with proven academic coaching"
        intro={`${ip.lead}.`}
        image={ip.heroImage}
        imageAlt="Students preparing for IELTS and PTE classes"
        crumbs={[{ label: "IELTS & PTE" }]}
      >
        <a href="#register" className="font-display inline-flex h-14 items-center rounded-full bg-logo-red px-7 text-[16.5px] font-bold text-white hover:bg-logo-red-deep">
          Register for a course
        </a>
      </PageHero>

      {/* why English matters */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="why-h">
        <div className="mx-auto grid max-w-[1360px] items-start gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h2 id="why-h" className="font-display max-w-[18ch] text-[34px] font-extrabold leading-[1.05] tracking-tight text-jeewa-900 sm:text-[46px]">
              Why English opens doors, at university and at work
            </h2>
            <div className="mt-6 grid max-w-[66ch] gap-4 text-[17px] leading-relaxed text-ink-soft">
              <p>{first}</p>
              <p>{second}</p>
              {rest.length > 0 && (
                <details className="group">
                  <summary className="font-display inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-bold text-jeewa-600 marker:hidden">
                    <span className="group-open:hidden">Read more</span>
                    <span className="hidden group-open:inline">Show less</span>
                  </summary>
                  <div className="mt-2 grid gap-4">
                    {rest.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src={ip.sideImage ?? ""} alt="Level up your English skills with Jeewa" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* prep courses */}
      <section className="bg-jeewa-50 py-20 sm:py-28" aria-labelledby="prep-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="prep-h" title="Build language confidence with Jeewa" intro="Choose the test that suits you. Both courses run for 4 or 8 weeks, in person or online." />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {ip.prep.map((p, i) => {
              const Icon = i === 0 ? PenLine : Laptop;
              return (
                <li key={p.name} className="rounded-[24px] bg-white p-7 ring-1 ring-line">
                  <span className="grid size-12 place-items-center rounded-2xl bg-jeewa-600 text-white">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="font-display mt-6 text-[26px] font-bold tracking-tight text-jeewa-900">{p.name}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{p.text}</p>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="font-display mt-5 inline-flex min-h-11 items-center gap-1.5 font-bold text-jeewa-600 hover:underline">
                    Official preparation resources <ArrowUpRight className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 overflow-hidden rounded-[24px] bg-white ring-1 ring-line">
            <table className="w-full text-left text-[16px]">
              <caption className="sr-only">IELTS and PTE prep courses compared</caption>
              <thead className="bg-jeewa-900 text-white">
                <tr>
                  <th scope="col" className="font-display w-[22%] px-5 py-4 text-[14px] font-bold sm:px-7">
                    <span className="sr-only">Feature</span>
                  </th>
                  <th scope="col" className="font-display px-5 py-4 text-[15px] font-bold sm:px-7">IELTS Prep Course</th>
                  <th scope="col" className="font-display px-5 py-4 text-[15px] font-bold sm:px-7">PTE Academic Prep Course</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ip.comparison.map((r) => (
                  <tr key={r.feature}>
                    <th scope="row" className="font-display px-5 py-4 text-[15px] font-bold text-jeewa-900 sm:px-7">
                      {r.feature}
                    </th>
                    <td className="px-5 py-4 text-ink sm:px-7">{r.ielts}</td>
                    <td className="px-5 py-4 text-ink sm:px-7">{r.pte}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* schedules */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="sched-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="sched-h" title="Class schedules and upcoming tests" intro="IELTS classes run in Panadura, Battaramulla, Matara and Kandy. Call your nearest branch to confirm the next start date." />
          <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] bg-jeewa-50 ring-1 ring-line">
              <Image src={ip.schedule ?? ""} alt="IELTS class schedules in Panadura, Battaramulla, Matara and Kandy" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain" />
            </div>
            <ul className="grid gap-3">
              {ip.programs.map((p) => (
                <li key={p.title} className="flex items-center gap-4 rounded-[20px] bg-jeewa-50 p-3 pr-5 ring-1 ring-line">
                  <span className="relative aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-xl bg-white">
                    {p.image && <Image src={p.image} alt="" fill sizes="128px" className="object-cover" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-semibold text-logo-red">{p.category}</span>
                    <span className="font-display block text-[17px] font-bold leading-snug text-jeewa-900">{p.title}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* requirements */}
      <section className="bg-jeewa-900 py-20 text-white sm:py-28" aria-labelledby="req-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="req-h" light title="Compare English requirements" intro="Minimum IELTS and PTE scores by destination. Requirements change, so your counsellor will confirm them for your course." />
          <div className="mt-10">
            <RequirementTabs data={ip.requirements} />
          </div>
        </div>
      </section>

      {/* register */}
      <section id="register" className="scroll-mt-24 bg-jeewa-50 py-20 sm:py-28" aria-labelledby="reg-h">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="reg-h" className="font-display max-w-[14ch] text-[36px] font-extrabold leading-[1.02] tracking-tight text-jeewa-900 sm:text-[50px]">
              Register now and start your journey today
            </h2>
            <p className="mt-5 max-w-[42ch] text-[17.5px] leading-relaxed text-ink-soft">Tell us which course and branch suit you, and when you’d like to start. We’ll call you back with the next class dates.</p>
          </div>
          <EnquiryForm
            submitLabel="Register my interest"
            fields={[
              { kind: "text", name: "name", label: "Your name", required: true, autoComplete: "name" },
              { kind: "phone", name: "phone", label: "Mobile number", required: true },
              { kind: "text", name: "email", label: "Email (optional)", type: "email", autoComplete: "email" },
              { kind: "select", name: "course", label: "Preferred course", options: ip.courses, required: true },
              { kind: "select", name: "branch", label: "Preferred branch", options: ip.branches, required: true },
              { kind: "select", name: "month", label: "Intake month", options: ip.months },
              { kind: "textarea", name: "message", label: "How can we help you? (optional)" },
            ]}
          />
        </div>
      </section>
    </>
  );
}

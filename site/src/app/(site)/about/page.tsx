import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Target } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Marquee } from "@/components/ui/marquee";
import { aboutPage as ap } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Jeewa Education: Sri Lanka’s pioneering Australian education consultancy since 2003. Our story, vision, partners and the team who guide our students.",
  alternates: { canonical: "/about" },
};

function initials(name: string) {
  return name
    .replace(/^(Mrs?\.|Ms\.)\s+/, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

function Person({ name, role, image }: { name: string; role: string; image: string | null }) {
  return (
    <li className="text-center">
      <div className="relative mx-auto aspect-[5/4] overflow-hidden rounded-[22px] bg-jeewa-100">
        {image ? (
          <Image src={image} alt={name} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover object-[50%_25%]" />
        ) : (
          <span className="font-display grid size-full place-items-center text-[40px] font-extrabold text-jeewa-600" aria-hidden>
            {initials(name)}
          </span>
        )}
      </div>
      <p className="font-display mt-4 text-[18px] font-bold text-jeewa-900">{name}</p>
      <p className="mt-0.5 text-[14.5px] text-ink-soft">{role}</p>
    </li>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Jeewa Education"
        intro={`${ap.subtitle}. Making the world your stage since 2003.`}
        image={ap.storyImages[0]}
        imageAlt="Jeewa Australian Education Roadshow"
        crumbs={[{ label: "About us" }]}
      />

      {/* who we are */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="who-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <h2 id="who-h" className="font-display max-w-[16ch] text-[36px] font-extrabold leading-[1.02] tracking-tight text-jeewa-900 sm:text-[50px]">
                Who we are
              </h2>
              <p className="mt-6 max-w-[68ch] text-[17.5px] leading-relaxed text-ink-soft">{ap.body}</p>
            </div>
            <div className="grid content-start gap-4">
              {[
                { icon: Eye, title: "Our vision", text: ap.vision },
                { icon: Target, title: "Our mission", text: ap.mission },
              ].map((v) => (
                <div key={v.title} className="rounded-[24px] bg-jeewa-50 p-7 ring-1 ring-line">
                  <v.icon className="size-7 text-jeewa-600" aria-hidden />
                  <h3 className="font-display mt-4 text-[22px] font-bold text-jeewa-900">{v.title}</h3>
                  <p className="mt-2 text-[16.5px] leading-relaxed text-ink-soft">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
          {ap.heroImage && (
            <figure className="mt-14">
              <div className="relative aspect-[1600/529] overflow-hidden rounded-[28px]">
                <Image src={ap.heroImage} alt="The Jeewa Education team" fill sizes="100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-[14.5px] text-ink-soft">The Jeewa Education team</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* timeline */}
      <section id="story" className="scroll-mt-24 bg-jeewa-900 py-20 text-white sm:py-28" aria-labelledby="story-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="story-h" light title="Our story timeline" intro="From a sole proprietorship in Panadura to seven offices in two countries." />
          <ol className="mt-14 border-l-2 border-white/15 pl-6 sm:pl-10">
            {ap.milestones.map((m) => (
              <li key={m.date + m.title} className="relative grid gap-4 pb-12 last:pb-0 md:grid-cols-[220px_minmax(0,1fr)_200px] md:items-center md:gap-8">
                <span aria-hidden className="absolute -left-[33px] top-2 size-4 rounded-full bg-white ring-4 ring-jeewa-900 sm:-left-[49px]" />
                <p className="font-display text-[22px] font-extrabold text-jeewa-200 sm:text-[26px]">{m.date}</p>
                <h3 className="font-display text-[20px] font-bold leading-snug sm:text-[24px]">{m.title}</h3>
                {m.image ? (
                  <div className="relative aspect-[16/10] w-full max-w-[260px] overflow-hidden rounded-2xl md:max-w-none">
                    <Image src={m.image} alt={m.title} fill sizes="200px" className="object-cover" />
                  </div>
                ) : (
                  <span className="hidden md:block" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* leadership */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="lead-h">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SectionHeading id="lead-h" title="Our leadership team" />
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {ap.leaders.map((l) => (
              <li key={l.name} className="flex flex-col overflow-hidden rounded-[24px] bg-jeewa-50 ring-1 ring-line">
                <div className="relative aspect-[4/3] bg-jeewa-100">
                  {l.image && <Image src={l.image} alt={l.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover object-top" />}
                </div>
                <div className="p-7">
                  <p className="text-[14px] font-semibold text-logo-red">Message from the {l.role.replace("Of", "of")}</p>
                  <h3 className="font-display mt-1 text-[23px] font-bold text-jeewa-900">{l.name}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{l.message}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="font-display mt-20 text-[28px] font-extrabold tracking-tight text-jeewa-900 sm:text-[34px]">Managers</h3>
          <ul className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {ap.managers.map((p) => (
              <Person key={p.name} {...p} />
            ))}
          </ul>

          <h3 className="font-display mt-20 text-[28px] font-extrabold tracking-tight text-jeewa-900 sm:text-[34px]">Team members</h3>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {ap.team.map((p) => (
              <Person key={p.name} {...p} />
            ))}
          </ul>
        </div>
      </section>

      {/* partners */}
      <section className="border-y border-line bg-jeewa-50/60 py-16" aria-labelledby="partners-h">
        <h2 id="partners-h" className="font-display mx-auto mb-10 max-w-[1360px] px-4 text-[28px] font-extrabold tracking-tight text-jeewa-900 sm:px-8 sm:text-[36px]">
          Our current partners
        </h2>
        <div className="relative">
          <Marquee duration={70}>
            {ap.partners.map((p) => (
              <div key={p.name} className="relative grid h-24 w-44 shrink-0 place-items-center rounded-2xl bg-white ring-1 ring-line">
                {p.image && (
                  <div className="relative h-16 w-32">
                    <Image src={p.image} alt={p.name} fill sizes="128px" className="object-contain" />
                  </div>
                )}
              </div>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#f8fafe] to-transparent sm:w-48" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#f8fafe] to-transparent sm:w-48" />
        </div>
      </section>

      <div className="h-20 bg-white sm:h-24" />
      <CtaBand />
    </>
  );
}

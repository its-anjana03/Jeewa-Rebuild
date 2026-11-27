"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Building2, HeartHandshake, MapPin, ShieldCheck } from "lucide-react";
import { offices } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;

/* Every point below restates something already published on jeewaeducation.lk. */
const points = [
  {
    icon: HeartHandshake,
    title: "A dedicated counsellor",
    text: "Your child works with a dedicated Jeewa counsellor on goals, budget and the best-fit study options. Students thank them by name: Navindi, Sanduni, Dimuthu, Kawshalya.",
  },
  {
    icon: Building2,
    title: "Visit us in person",
    text: "Talk to us face to face at our offices in Battaramulla, Panadura, Kandy and Matara.",
  },
  {
    icon: MapPin,
    title: "Support after they land",
    text: "Our own teams in Brisbane, Melbourne and Perth, with help for airport pickup, accommodation and student health cover.",
  },
  {
    icon: ShieldCheck,
    title: "23 years of experience",
    text: "Jeewa began in Panadura in December 2003 and has guided more than 8000 students since.",
  },
];

export function ForParents() {
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="parents-h">
      <div className="mx-auto grid max-w-[1360px] gap-14 px-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        <div>
          <h2 id="parents-h" className="font-display max-w-[13ch] text-[40px] font-extrabold leading-[1] tracking-[-0.035em] text-jeewa-900 sm:text-[56px]">
            For parents: what to expect
          </h2>
          <p className="mt-6 max-w-[48ch] text-[18px] leading-relaxed text-ink-soft">
            Sending a child abroad is a family decision. Here is how Jeewa looks after both of you, from the first meeting to life on campus.
          </p>

          <figure className="mt-10 overflow-hidden rounded-[26px] bg-jeewa-50 ring-1 ring-line">
            <div className="grid grid-cols-[112px_1fr] items-stretch sm:grid-cols-[148px_1fr]">
              <div className="relative">
                <Image src="/images/people/jalitha.webp" alt="Jalitha Piyuman" fill sizes="148px" className="object-cover object-[50%_25%]" />
              </div>
              <div className="p-5 sm:p-6">
                <blockquote className="font-display text-[19px] font-bold leading-snug text-ink sm:text-[21px]">
                  “Very good place, me and my parents only visit them 4 times to get my student visa for Australia.”
                </blockquote>
                <figcaption className="mt-3 text-[14.5px] text-ink-soft">
                  <b className="text-ink">Jalitha Piyuman</b> · Bachelor of Engineering (Honours) · Curtin University
                </figcaption>
              </div>
            </div>
          </figure>
        </div>

        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {points.map((p, i) => (
              <motion.li
                key={p.title}
                className="rounded-[22px] bg-white p-6 ring-1 ring-line"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: i * 0.06, ease }}
              >
                <span className="grid size-11 place-items-center rounded-xl bg-jeewa-600 text-white">
                  <p.icon className="size-5" strokeWidth={2} />
                </span>
                <h3 className="font-display mt-5 text-[21px] font-bold tracking-tight text-jeewa-900">{p.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{p.text}</p>
              </motion.li>
            ))}
          </ul>

          <div className="mt-4 rounded-[22px] bg-jeewa-900 p-6 text-white">
            <h3 className="font-display text-[18px] font-bold">Call your nearest office</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {offices.sriLanka.map((o) => (
                <li key={o.name} className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-[15px]">
                  <span className="text-white/80">{o.name.replace("Jeewa ", "")}</span>
                  <a href={o.phones[0].href} className="font-display inline-flex min-h-11 items-center font-bold text-white underline decoration-white/30 hover:decoration-white">
                    {o.phones[0].label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

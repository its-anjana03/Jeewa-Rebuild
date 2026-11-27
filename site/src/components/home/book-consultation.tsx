"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Mail, Phone } from "lucide-react";
import { contact, destinations, intakeOptions, offices, studyLevels } from "@/content/site";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;

const field =
  "h-12 w-full rounded-xl border bg-white px-4 text-[16px] text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-jeewa-600 focus:ring-4 focus:ring-jeewa-600/10";

/** Front-end only: validates and shows a success state. Nothing is sent until a backend is approved. */
export function BookConsultation() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(f.get("name") || "").trim()) next.name = "Please enter your name.";
    const phone = String(f.get("phone") || "").replace(/[\s-]/g, "");
    if (!/^\d{9,10}$/.test(phone)) next.phone = "Enter a mobile number with 9 or 10 digits, for example 77 123 4567.";
    const email = String(f.get("email") || "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "This email address doesn’t look complete.";
    if (!f.get("consent")) next.consent = "Please agree so a counsellor can contact you.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
    else e.currentTarget.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }

  return (
    <section id="book" className="scroll-mt-24 bg-white pb-24 sm:pb-32" aria-labelledby="book-h">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div
          className="relative overflow-hidden rounded-[32px] px-5 py-12 text-white sm:px-12 sm:py-16"
          style={{ background: "radial-gradient(60% 80% at 100% 0%, rgba(77,140,230,0.45), transparent 70%), linear-gradient(160deg, #0a4cb4 0%, #0041a3 35%, #002770 100%)" }}
        >
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <h2 id="book-h" className="font-display max-w-[12ch] text-[40px] font-extrabold leading-[1] tracking-[-0.035em] sm:text-[58px]">
                Start your journey today
              </h2>
              <p className="mt-5 max-w-[42ch] text-[18px] leading-relaxed text-white/85">
                Book a free consultation, a Jeewa counsellor will contact you with the most useful next step.
              </p>
              <ul className="mt-10 grid gap-3 text-[16px]">
                <li>
                  <a href={contact.headOfficePhone.href} className="inline-flex min-h-11 items-center gap-3 font-semibold hover:underline">
                    <span className="grid size-10 place-items-center rounded-full bg-white/12"><Phone className="size-[18px]" /></span>
                    {contact.headOfficePhone.label} · {contact.hotline.label}
                  </a>
                </li>
                <li>
                  <a href={contact.email.href} className="inline-flex min-h-11 items-center gap-3 font-semibold hover:underline">
                    <span className="grid size-10 place-items-center rounded-full bg-white/12"><Mail className="size-[18px]" /></span>
                    {contact.email.label}
                  </a>
                </li>
              </ul>
              <p className="mt-8 max-w-[44ch] text-[14.5px] leading-relaxed text-white/65">
                Already in Australia? Call {offices.australia.map((o) => `${o.name.replace("Jeewa ", "")} ${o.phones[0].label}`).join(", ")}.
              </p>
            </div>

            <div className="rounded-[24px] bg-white p-5 text-ink shadow-[0_40px_80px_-40px_rgba(0,8,20,0.8)] sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid min-h-[420px] place-content-center text-center">
                    <span className="mx-auto grid size-14 place-items-center rounded-full bg-logo-green text-white"><Check className="size-7" /></span>
                    <h3 className="font-display mt-5 text-[26px] font-extrabold tracking-tight text-jeewa-900">Thank you</h3>
                    <p className="mx-auto mt-2 max-w-[34ch] text-[16.5px] text-ink-soft">A Jeewa counsellor will contact you with the most useful next step.</p>
                    <p className="mx-auto mt-6 max-w-[38ch] rounded-xl bg-jeewa-50 px-4 py-3 text-[13.5px] text-ink-soft">Concept preview: this form isn’t connected yet, so nothing was sent.</p>
                    <button type="button" onClick={() => setSent(false)} className="font-display mx-auto mt-6 min-h-11 font-bold text-jeewa-600 hover:underline">Send another request</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name" error={errors.name} className="sm:col-span-2">
                      {(p) => <input {...p} name="name" autoComplete="name" className={cn(field, errors.name ? "border-logo-red" : "border-line")} />}
                    </Field>
                    <Field label="Mobile number" error={errors.phone}>
                      {(p) => (
                        <div className={cn("flex h-12 overflow-hidden rounded-xl border bg-white transition focus-within:border-jeewa-600 focus-within:ring-4 focus-within:ring-jeewa-600/10", errors.phone ? "border-logo-red" : "border-line")}>
                          <select name="cc" aria-label="Country code" className="border-r border-line bg-jeewa-50 pl-3 pr-1 text-[15px] font-semibold outline-none">
                            <option>+94</option>
                            <option>+61</option>
                          </select>
                          <input {...p} name="phone" inputMode="tel" autoComplete="tel-national" placeholder="77 123 4567" className="min-w-0 flex-1 px-3 text-[16px] outline-none" />
                        </div>
                      )}
                    </Field>
                    <Field label="Email (optional)" error={errors.email}>
                      {(p) => <input {...p} name="email" type="email" autoComplete="email" className={cn(field, errors.email ? "border-logo-red" : "border-line")} />}
                    </Field>
                    <Field label="Where would you like to study?">
                      {(p) => (
                        <select {...p} name="destination" className={cn(field, "border-line")}>
                          {destinations.map((d) => <option key={d.slug}>{d.name}</option>)}
                          <option>Not sure yet</option>
                        </select>
                      )}
                    </Field>
                    <Field label="Preferred intake">
                      {(p) => (
                        <select {...p} name="intake" className={cn(field, "border-line")} defaultValue="Not sure yet">
                          {intakeOptions.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      )}
                    </Field>
                    <fieldset className="sm:col-span-2">
                      <legend className="mb-2 text-[14px] font-semibold">Study level</legend>
                      <div className="flex flex-wrap gap-2">
                        {studyLevels.map((l, i) => (
                          <label key={l} className="cursor-pointer">
                            <input type="radio" name="level" value={l} defaultChecked={i === 0} className="peer sr-only" />
                            <span className="font-display inline-flex h-11 items-center rounded-full px-5 text-[15px] font-semibold ring-1 ring-line transition-colors peer-checked:bg-jeewa-600 peer-checked:text-white peer-checked:ring-jeewa-600 peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-[#f5c542]">
                              {l}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <Field label="How can we help you? (optional)" className="sm:col-span-2">
                      {(p) => <textarea {...p} name="message" rows={3} className={cn(field, "h-auto resize-y border-line py-3")} />}
                    </Field>
                    <div className="sm:col-span-2">
                      <label className="flex items-start gap-3 text-[14.5px] leading-snug text-ink-soft">
                        <input name="consent" type="checkbox" aria-invalid={!!errors.consent} className="mt-0.5 size-5 shrink-0 accent-[#0041a3]" />
                        <span>
                          I agree that my details may be stored so a Jeewa counsellor can contact me. See the <a href="/privacy" className="font-semibold text-jeewa-600 underline">privacy policy</a>.
                        </span>
                      </label>
                      {errors.consent && <p role="alert" className="mt-2 text-[14px] font-medium text-logo-red">{errors.consent}</p>}
                    </div>
                    <button type="submit" className="font-display h-14 rounded-full bg-logo-red text-[17px] font-bold text-white shadow-[0_16px_36px_-18px_rgba(191,33,37,0.9)] transition-colors hover:bg-logo-red-deep sm:col-span-2">
                      Book my free consultation
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: (p: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = "f-" + label.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <label htmlFor={id} className="text-[14px] font-semibold">
        {label}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-err` : undefined })}
      {error && (
        <p id={`${id}-err`} role="alert" className="text-[14px] font-medium text-logo-red">
          {error}
        </p>
      )}
    </div>
  );
}

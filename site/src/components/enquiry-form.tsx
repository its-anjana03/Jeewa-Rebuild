"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type FormField =
  | { kind: "text"; name: string; label: string; required?: boolean; type?: "text" | "email"; autoComplete?: string; wide?: boolean }
  | { kind: "phone"; name: string; label: string; required?: boolean }
  | { kind: "select"; name: string; label: string; options: string[]; required?: boolean; placeholder?: string }
  | { kind: "choice"; name: string; label: string; options: string[] }
  | { kind: "textarea"; name: string; label: string; required?: boolean };

const input =
  "h-12 w-full rounded-xl border bg-white px-4 text-[16px] text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-jeewa-600 focus:ring-4 focus:ring-jeewa-600/10";

/**
 * Front-end only enquiry form: validates, then shows a thank-you state.
 * Nothing is sent anywhere until management approves a backend or CRM.
 */
export function EnquiryForm({
  fields,
  submitLabel,
  className,
  hidden,
}: {
  fields: FormField[];
  submitLabel: string;
  className?: string;
  /** Extra values sent with the form, e.g. which event the visitor is registering for. */
  hidden?: Record<string, string>;
}) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const fl of fields) {
      const v = String(f.get(fl.name) ?? "").trim();
      if (fl.kind === "phone") {
        if (!/^\d{9,10}$/.test(v.replace(/[\s-]/g, ""))) next[fl.name] = "Enter a mobile number with 9 or 10 digits, for example 77 123 4567.";
      } else if (fl.kind === "text" && fl.type === "email") {
        if ((fl.required && !v) || (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))) next[fl.name] = "Please enter a complete email address.";
      } else if ("required" in fl && fl.required && !v) {
        next[fl.name] = `Please fill in “${fl.label.replace(" (optional)", "")}”.`;
      }
    }
    if (!f.get("consent")) next.consent = "Please agree so a Jeewa counsellor can contact you.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
    else requestAnimationFrame(() => e.currentTarget?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
  }

  return (
    <div className={cn("rounded-[24px] bg-white p-5 text-ink shadow-[0_40px_80px_-44px_rgba(0,13,61,0.7)] ring-1 ring-line sm:p-8", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid min-h-[360px] place-content-center text-center" role="status">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-logo-green text-white">
              <Check className="size-7" />
            </span>
            <h3 className="font-display mt-5 text-[26px] font-extrabold tracking-tight text-jeewa-900">Thank you</h3>
            <p className="mx-auto mt-2 max-w-[34ch] text-[16.5px] text-ink-soft">A Jeewa counsellor will contact you with the most useful next step.</p>
            <p className="mx-auto mt-6 max-w-[38ch] rounded-xl bg-jeewa-50 px-4 py-3 text-[13.5px] text-ink-soft">Concept preview: this form isn’t connected yet, so nothing was sent.</p>
            <button type="button" onClick={() => setSent(false)} className="font-display mx-auto mt-6 min-h-11 font-bold text-jeewa-600 hover:underline">
              Send another request
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-4 sm:grid-cols-2">
            {hidden && Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
            {fields.map((fl) => {
              const id = `${uid}-${fl.name}`;
              const err = errors[fl.name];
              const describedBy = err ? `${id}-err` : undefined;
              const wide = fl.kind === "textarea" || fl.kind === "choice" || (fl.kind === "text" && fl.wide);
              const label = fl.label + ("required" in fl && fl.required === false ? "" : "");
              return (
                <div key={fl.name} className={cn("grid content-start gap-1.5", wide && "sm:col-span-2")}>
                  {fl.kind === "choice" ? (
                    <fieldset>
                      <legend className="mb-2 text-[14px] font-semibold">{fl.label}</legend>
                      <div className="flex flex-wrap gap-2">
                        {fl.options.map((o, i) => (
                          <label key={o} className="cursor-pointer">
                            <input type="radio" name={fl.name} value={o} defaultChecked={i === 0} className="peer sr-only" />
                            <span className="font-display inline-flex h-11 items-center rounded-full px-5 text-[15px] font-semibold ring-1 ring-line transition-colors peer-checked:bg-jeewa-600 peer-checked:text-white peer-checked:ring-jeewa-600 peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-[#f5c542]">
                              {o}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ) : (
                    <>
                      <label htmlFor={id} className="text-[14px] font-semibold">
                        {label}
                      </label>
                      {fl.kind === "text" && (
                        <input id={id} name={fl.name} type={fl.type ?? "text"} autoComplete={fl.autoComplete} aria-invalid={!!err} aria-describedby={describedBy} className={cn(input, err ? "border-logo-red" : "border-line")} />
                      )}
                      {fl.kind === "phone" && (
                        <div className={cn("flex h-12 overflow-hidden rounded-xl border bg-white transition focus-within:border-jeewa-600 focus-within:ring-4 focus-within:ring-jeewa-600/10", err ? "border-logo-red" : "border-line")}>
                          <select name={`${fl.name}-cc`} aria-label="Country code" className="border-r border-line bg-jeewa-50 pl-3 pr-1 text-[15px] font-semibold outline-none">
                            <option>+94</option>
                            <option>+61</option>
                          </select>
                          <input id={id} name={fl.name} inputMode="tel" autoComplete="tel-national" placeholder="77 123 4567" aria-invalid={!!err} aria-describedby={describedBy} className="min-w-0 flex-1 px-3 text-[16px] outline-none" />
                        </div>
                      )}
                      {fl.kind === "select" && (
                        <select id={id} name={fl.name} defaultValue="" aria-invalid={!!err} aria-describedby={describedBy} className={cn(input, err ? "border-logo-red" : "border-line")}>
                          <option value="" disabled>
                            {fl.placeholder ?? "Choose one"}
                          </option>
                          {fl.options.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      )}
                      {fl.kind === "textarea" && (
                        <textarea id={id} name={fl.name} rows={4} aria-invalid={!!err} aria-describedby={describedBy} className={cn(input, "h-auto resize-y py-3", err ? "border-logo-red" : "border-line")} />
                      )}
                    </>
                  )}
                  {err && (
                    <p id={`${id}-err`} role="alert" className="text-[14px] font-medium text-logo-red">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
            <div className="sm:col-span-2">
              <label className="flex items-start gap-3 text-[14.5px] leading-snug text-ink-soft">
                <input name="consent" type="checkbox" aria-invalid={!!errors.consent} className="mt-0.5 size-5 shrink-0 accent-[#0041a3]" />
                <span>
                  I agree that my details may be stored so a Jeewa counsellor can contact me. See the{" "}
                  <a href="/privacy" className="font-semibold text-jeewa-600 underline">
                    privacy policy
                  </a>
                  .
                </span>
              </label>
              {errors.consent && (
                <p role="alert" className="mt-2 text-[14px] font-medium text-logo-red">
                  {errors.consent}
                </p>
              )}
            </div>
            <button type="submit" className="font-display h-14 rounded-full bg-logo-red text-[17px] font-bold text-white shadow-[0_16px_36px_-18px_rgba(191,33,37,0.9)] transition-colors hover:bg-logo-red-deep sm:col-span-2">
              {submitLabel}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

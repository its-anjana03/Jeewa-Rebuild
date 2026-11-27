import { PageHero } from "@/components/page-hero";
import { contact } from "@/content/site";

/**
 * The live site has no privacy policy or terms yet (see audit/issues.md B1).
 * This page says so honestly instead of inventing legal text; replace it with text approved by management.
 */
export function LegalPlaceholder({ title }: { title: string }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: title }]} />
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[760px] px-4 sm:px-8">
          <p className="text-[18px] leading-relaxed text-ink-soft">
            This page is being prepared. If you have a question about how Jeewa Education handles your personal information, please email{" "}
            <a href={contact.email.href} className="font-semibold text-jeewa-600 underline">
              {contact.email.label}
            </a>{" "}
            or call{" "}
            <a href={contact.headOfficePhone.href} className="font-semibold text-jeewa-600 underline">
              {contact.headOfficePhone.label}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/home/mobile-action-bar";
import { CookieConsent } from "@/components/cookie-consent";
import { OrgJsonLd } from "@/components/org-json-ld";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-jeewa-900">
        Skip to content
      </a>
      <SiteHeader tone="dark" />
      <main id="main">{children}</main>
      <SiteFooter />
      <MobileActionBar />
      <CookieConsent />
      <OrgJsonLd />
    </>
  );
}

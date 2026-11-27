import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { destinations } from "@/content/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader tone="dark" />
      <main id="main">
        <section
          className="pb-24 pt-[140px] text-white"
          style={{ background: "linear-gradient(180deg, #0a4cb4 0%, #0041a3 40%, #00307f 100%)" }}
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
            <p className="font-display text-[18px] font-bold text-jeewa-200">404</p>
            <h1 className="font-display mt-3 max-w-[16ch] text-[44px] font-extrabold leading-[1] tracking-[-0.035em] sm:text-[64px]">We can’t find that page</h1>
            <p className="mt-5 max-w-[48ch] text-[18px] text-white/85">It may have moved during our website update. Try one of these instead:</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              <li>
                <Link href="/" className="font-display inline-flex h-12 items-center rounded-full bg-white px-6 font-bold text-jeewa-900">
                  Home
                </Link>
              </li>
              {destinations.map((d) => (
                <li key={d.slug}>
                  <Link href={`/destinations/${d.slug}`} className="font-display inline-flex h-12 items-center rounded-full px-5 font-semibold ring-1 ring-white/30 hover:bg-white/10">
                    Study in {d.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="font-display inline-flex h-12 items-center rounded-full px-5 font-semibold ring-1 ring-white/30 hover:bg-white/10">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

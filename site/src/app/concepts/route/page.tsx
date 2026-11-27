import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { RouteHero } from "@/components/route/route-hero";
import { OnshoreNetwork } from "@/components/route/onshore-network";

export const metadata: Metadata = { title: "Concept 1 · Route | Jeewa Education" };

export default function Page() {
  return (
    <>
      <SiteHeader tone="dark" />
      <main>
        <RouteHero />
        <OnshoreNetwork />
      </main>
    </>
  );
}

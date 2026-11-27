import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { ResultsWallHero } from "@/components/wall/results-wall-hero";
import { StudentStories } from "@/components/wall/student-stories";

export const metadata: Metadata = { title: "Concept 2 · Results Wall | Jeewa Education" };

export default function Page() {
  return (
    <>
      <SiteHeader tone="light" />
      <main>
        <ResultsWallHero />
        <StudentStories />
      </main>
    </>
  );
}

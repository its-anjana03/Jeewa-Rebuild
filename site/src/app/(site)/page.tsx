import type { Metadata } from "next";
import { HomeHero } from "@/components/home/home-hero";
import { JourneyScroll } from "@/components/cinema/journey-scroll";
import { StudentStories } from "@/components/wall/student-stories";
import { OnshoreNetwork } from "@/components/route/onshore-network";
import { ForParents } from "@/components/home/for-parents";
import { Scholarships } from "@/components/home/scholarships";
import { Events } from "@/components/home/events";
import { BookConsultation } from "@/components/home/book-consultation";

export const metadata: Metadata = {
  title: { absolute: "Jeewa Education | Study in Your Dream Country" },
  alternates: { canonical: "/" },
  description:
    "Award-winning international education consultancy in Sri Lanka and Australia. Study in Australia, New Zealand, the UK, Canada, Malaysia or Singapore with Jeewa Education.",
};

/**
 * Home page order follows a parent's questions:
 * where can my child go → how does it work → who has done it → who helps in Australia →
 * what about us as parents → scholarships → events → book.
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <JourneyScroll />
      <StudentStories />
      <OnshoreNetwork />
      <ForParents />
      <Scholarships />
      <Events />
      <BookConsultation />
    </>
  );
}

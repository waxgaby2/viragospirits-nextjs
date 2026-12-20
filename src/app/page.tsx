import { Header } from "./ui/header";
import { Hero } from "./ui/hero";
import { Story } from "./ui/outStory";
import { Tear } from "./ui/tear";
import { AfterHero } from "./ui/afterHero";
import { OurSpirits } from "./ui/ourSpirits";
import { VisitUs } from "./ui/visitUsHome";
import { StayInLoop } from "./ui/newsletter";
import { Footer } from "./ui/footer";
import { Suspense } from "react";
import SpiritsLoading from "./ui/ourSpiritsSkeleton";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[#f4f0e9] text-[#201a17]">
      <Header />
      <Hero />
      <AfterHero />
      <Tear />
      <Story />
      <Suspense fallback={<SpiritsLoading />}>
        <OurSpirits />
      </Suspense>
      <VisitUs />
      <StayInLoop />
      <Footer />
    </main>
  );
}
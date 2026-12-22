import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Partners } from "@/components/sections/Partners";
import { HeimdallPresentation } from "@/components/sections/HeimdallPresentation";
import { OccurrenceFlowSection } from "@/components/sections/OccurrenceFlow";
import { AnalyticsGrid } from "@/components/sections/AnalyticsGrid";
import { HeimdallAdvantages } from "@/components/sections/HeimdallAdvantages";
import { Integrations } from "@/components/sections/Integrations";
import { ExpertiseAreas } from "@/components/sections/ExpertiseAreas";
import { About } from "@/components/sections/About";
import { Partnership } from "@/components/sections/Partnership";
import { FAQ } from "@/components/sections/FAQ";
import { CTABanner } from "@/components/sections/CTABanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <Partners />
        <HeimdallPresentation />
        <OccurrenceFlowSection />
        <AnalyticsGrid />
        <HeimdallAdvantages />
        <Integrations />
        <ExpertiseAreas />
        <About />
        <Partnership />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}

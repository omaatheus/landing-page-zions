import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { AnalyticsGrid } from "@/components/sections/AnalyticsGrid";
import { HeimdallPresentation } from "@/components/sections/HeimdallPresentation";
import { Partners } from "@/components/sections/Partners";
import { HeimdallAdvantages } from "@/components/sections/HeimdallAdvantages";
import { ExpertiseAreas } from "@/components/sections/ExpertiseAreas";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      {/* Floating high-tech Header */}
      <Navbar />
      
      {/* Main landing sections */}
      <main className="flex flex-col">
        <Hero />
        
        {/* Analytics Grid showcasing Heimdall features */}
        <AnalyticsGrid />
        
        {/* Heimdall software presentation video */}
        <HeimdallPresentation />
        
        {/* Homologated partners marquee scroll */}
        <Partners />
        
        {/* Heimdall Advantages Bento Grid */}
        <HeimdallAdvantages />

        {/* Expertise areas grid */}
        <ExpertiseAreas />
        
        {/* Tech articles slider 
        <BlogPreview />*/}
      </main>

      {/* Futuristic footer layout */}
      <Footer />
    </>
  );
}


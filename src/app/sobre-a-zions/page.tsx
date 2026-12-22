import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { About } from "@/components/sections/About";
import { MissionVision } from "@/components/sections/about/MissionVision";
import { Testimonials } from "@/components/sections/about/Testimonials";
import { Partners } from "@/components/sections/Partners";
import { Partnership } from "@/components/sections/Partnership";
import { ContactSection } from "@/components/sections/about/ContactSection";

export const metadata: Metadata = {
  title: "Sobre a Zions Vision | IA própria para segurança",
  description:
    "Conheça a Zions Vision: especialistas em inteligência artificial e visão computacional, com IA própria treinada por mestres e doutores em Campinas/SP.",
};

export default function SobrePage() {
  return (
    <>
      <Navbar />

      <main className="relative flex min-h-screen flex-col overflow-hidden bg-navy-950">
        <AboutHero />
        <About id="quem-somos" showStats={false} showLink={false} />
        <MissionVision />
        <Testimonials />
        <Partners />
        <Partnership />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

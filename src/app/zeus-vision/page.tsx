import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ZeusHero } from "@/components/sections/zeus/ZeusHero";
import { ZeusSegments } from "@/components/sections/zeus/ZeusSegments";
import { ZeusAppShowcase } from "@/components/sections/zeus/ZeusAppShowcase";
import { ZeusAppFeatures } from "@/components/sections/zeus/ZeusAppFeatures";
import { ZeusHowItWorks } from "@/components/sections/zeus/ZeusHowItWorks";
import { ZeusHardwareCalculator } from "@/components/sections/ZeusHardwareCalculator";

export const metadata: Metadata = {
  title: "Zeus Vision | Monitoramento e gravação de vídeo em nuvem · Zions Vision",
  description:
    "Plataforma multiplataforma de monitoramento e gravação de vídeo em nuvem ou local, com aplicativo whitelabel com a sua marca para ver câmeras ao vivo e gravações.",
};

export default function ZeusVisionPage() {
  return (
    // .theme-zeus troca a paleta da marca para vermelho em toda a página (ver globals.css)
    <div className="theme-zeus min-h-screen bg-navy-950">
      <Navbar />

      <main className="relative flex min-h-screen flex-col overflow-hidden bg-navy-950">
        <ZeusHero />
        <ZeusSegments />
        <ZeusAppShowcase />
        <ZeusAppFeatures />
        <ZeusHowItWorks />
        <ZeusHardwareCalculator />
      </main>

      <Footer />
    </div>
  );
}

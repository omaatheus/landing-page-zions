import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { HeimdallHero } from "@/components/sections/heimdall/HeimdallHero";
import { HeimdallPresentation } from "@/components/sections/HeimdallPresentation";
import { OccurrenceFlowSection } from "@/components/sections/OccurrenceFlow";
import { HeimdallEnvironments } from "@/components/sections/heimdall/HeimdallEnvironments";
import { AnalyticsGrid } from "@/components/sections/AnalyticsGrid";
import { HeimdallAlerts } from "@/components/sections/heimdall/HeimdallAlerts";
import { HeimdallAdvantages } from "@/components/sections/HeimdallAdvantages";
import { Integrations } from "@/components/sections/Integrations";

export const metadata: Metadata = {
  title: "Heimdall | Analíticos de vídeo com IA · Zions Vision",
  description:
    "Heimdall é a plataforma de analíticos de imagens da Zions Vision: transforme câmeras comuns em guardiãs inteligentes, com mais de 30 analíticos e alertas em tempo real.",
};

export default function HeimdallPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex min-h-screen flex-col overflow-hidden bg-navy-950">
        <HeimdallHero />
        <HeimdallPresentation />
        <OccurrenceFlowSection />
        <HeimdallEnvironments />

        {/* Âncora usada pelo CTA do hero */}
        <div id="analiticos-grid">
          <AnalyticsGrid />
        </div>

        <HeimdallAlerts />
        <Integrations />
        <HeimdallAdvantages />
      </main>

      <Footer />
    </>
  );
}

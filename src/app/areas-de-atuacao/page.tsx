import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AreasHero } from "@/components/sections/areas/AreasHero";
import { VerticalShowcase } from "@/components/sections/areas/VerticalShowcase";
import { OccurrenceFlowSection } from "@/components/sections/OccurrenceFlow";
import { Integrations } from "@/components/sections/Integrations";
import { CTABanner } from "@/components/sections/CTABanner";
import { Highlight } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Áreas de atuação | Zions Vision",
  description:
    "Analíticos de vídeo com IA própria e gravação em nuvem para centrais de monitoramento, condomínios, indústria, varejo, educação e segurança pública.",
};

export default function AreasDeAtuacaoPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex min-h-screen flex-col overflow-hidden bg-navy-950">
        <AreasHero />
        <VerticalShowcase />
        <OccurrenceFlowSection
          title={
            <>
              Uma plataforma, <Highlight>qualquer segmento</Highlight>
            </>
          }
          description="Seja qual for o seu cenário, o caminho é o mesmo: a câmera capta, a IA identifica e o alerta chega a quem precisa agir, em segundos."
        />
        <Integrations />
        <CTABanner />
      </main>

      <Footer />
    </>
  );
}

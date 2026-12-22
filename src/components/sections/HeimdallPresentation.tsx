import React from "react";
import { Section, SectionHeading, Highlight } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const VIDEO_URL = "https://www.youtube-nocookie.com/embed/oydSFw2E2j4?rel=0";

export const HeimdallPresentation: React.FC = () => {
  return (
    <Section id="solucoes">
      <Reveal>
        <SectionHeading
          title={
            <>
              Transforme câmeras comuns em <Highlight>guardiãs inteligentes</Highlight>
            </>
          }
          description="O Heimdall unifica os fluxos de vídeo que você já tem e aplica modelos de IA em tempo real, sem trocar nenhuma câmera. Assista e veja a plataforma em ação."
        />
      </Reveal>

      <Reveal delay={0.1} className="relative mx-auto max-w-5xl">
        {/* Halo de luz da marca atrás do vídeo */}
        <div
          aria-hidden
          className="absolute -inset-x-10 -inset-y-8 -z-10 rounded-[3rem] bg-brand-600/25 blur-3xl"
        />
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-navy-900 shadow-2xl shadow-black/50">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={VIDEO_URL}
              title="Apresentação da plataforma Heimdall"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

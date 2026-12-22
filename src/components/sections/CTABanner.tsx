import React from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/constants/site";

export const CTABanner: React.FC = () => {
  return (
    <section id="contato" className="relative w-full px-4 pb-24 md:px-6 md:pb-32">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-navy-900 px-6 py-20 text-center md:px-16 md:py-28">
          <AuroraBackground className="-z-10 opacity-80" />
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
            <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
              Teste nossas soluções inteligentes gratuitamente
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-slate-300">
              Fale com a nossa equipe e veja, nas suas próprias câmeras, como a IA da Zions transforma a sua operação de
              segurança.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={SITE.demoUrl} size="lg">
                Falar com especialista
                <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

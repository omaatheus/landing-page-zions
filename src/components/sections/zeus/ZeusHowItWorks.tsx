import React from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Entre em contato",
    subtitle: "Fale com o nosso time comercial.",
    desc: "Explique a volumetria de câmeras, os locais a serem monitorados e as necessidades específicas da sua operação.",
  },
  {
    title: "Contratação e personalização",
    subtitle: "Forneça sua marca para a compilação do app whitelabel.",
    desc: "Finalize os termos comerciais e envie o logotipo, as cores e as diretrizes da sua empresa para customizarmos seu aplicativo.",
  },
  {
    title: "Pronto para operar!",
    subtitle: "Liberação imediata dos servidores.",
    desc: "Nossa equipe implanta o sistema e entrega suas chaves de acesso. Sua plataforma própria de monitoramento entra no ar.",
  },
];

export const ZeusHowItWorks: React.FC = () => {
  return (
    <Section id="como-funciona">
      <SectionHeading
        title="Como funciona a contratação?"
        description="A ativação do Zeus Vision é rápida e simplificada, focada em entregar o seu sistema no menor tempo possível."
      />

      <ol className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {STEPS.map((step, i) => {
          const isLast = i === STEPS.length - 1;
          return (
            <li key={step.title} className="relative">
              {/* Conector suave até a próxima etapa */}
              {!isLast && (
                <>
                  <span
                    aria-hidden
                    className="absolute -bottom-8 left-6 top-16 w-px -translate-x-1/2 bg-gradient-to-b from-brand-400/50 to-brand-400/0 md:hidden"
                  />
                  <span
                    aria-hidden
                    className="absolute -right-4 left-16 top-6 hidden h-px bg-gradient-to-r from-brand-400/50 to-brand-400/0 md:block"
                  />
                </>
              )}

              <Reveal delay={i * 0.12} className="flex gap-5 md:flex-col md:gap-6">
                <span
                  className={cn(
                    "relative flex size-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold",
                    isLast
                      ? "bg-brand-500 text-white shadow-glow"
                      : "bg-gradient-to-b from-brand-500/25 to-brand-500/5 text-brand-200 ring-1 ring-brand-400/30",
                  )}
                >
                  <span className="sr-only">Etapa </span>
                  {i + 1}
                </span>

                <div className="flex flex-col pt-1 md:pt-0">
                  <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-1.5 text-sm font-medium text-brand-300">{step.subtitle}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{step.desc}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal delay={0.3} className="mt-16 flex justify-center">
        <ButtonLink href={SITE.demoUrl} size="lg" className="w-full sm:w-auto">
          Agendar demonstração
          <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
        </ButtonLink>
      </Reveal>
    </Section>
  );
};

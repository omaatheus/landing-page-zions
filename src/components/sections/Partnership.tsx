import React from "react";
import { GraduationCap, Headset, Megaphone, TrendingUp } from "lucide-react";
import { Section, SectionHeading, Highlight } from "@/components/ui/Section";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappLink } from "@/constants/site";

const steps = [
  {
    icon: GraduationCap,
    title: "Treinamento",
    text: "Capacitamos a sua equipe para dominar a plataforma e oferecer o melhor suporte aos seus clientes.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    text: "Receba materiais de divulgação que você pode personalizar com a sua marca para impulsionar as vendas.",
  },
  {
    icon: Headset,
    title: "Suporte",
    text: "Conte com uma equipe de mestres e doutores em tecnologia para tirar dúvidas e garantir o bom funcionamento.",
  },
  {
    icon: TrendingUp,
    title: "Recorrência",
    text: "Seu faturamento cresce junto com as vendas: você recebe uma porcentagem da mensalidade paga pelos clientes.",
  },
];

export const Partnership: React.FC = () => {
  return (
    <Section id="parceria" className="overflow-hidden">
      {/* Brilho de fundo da seção */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/10 blur-[140px]"
      />

      <Reveal>
        <SectionHeading
          title={
            <>
              Seja nosso parceiro para <Highlight>grandes resultados</Highlight>
            </>
          }
          description="Tenha acesso a tecnologia de ponta e suporte especializado para impulsionar o seu crescimento."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08} className="h-full">
            <GlowCard className="flex h-full flex-col gap-6 p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
                  <Icon className="size-5" />
                </span>
                <span className="font-display text-sm font-medium text-slate-500 tabular-nums">0{i + 1}</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                <p className="text-[15px] leading-relaxed text-slate-400">{text}</p>
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-12 flex justify-center">
        <ButtonLink
          href={whatsappLink("Olá! Tenho interesse no programa de parceria da Zions Vision.")}
          variant="secondary"
          size="lg"
        >
          Quero ser parceiro
        </ButtonLink>
      </Reveal>
    </Section>
  );
};

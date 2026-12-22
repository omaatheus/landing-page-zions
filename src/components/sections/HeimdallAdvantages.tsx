import React from "react";
import { BellRing, ChartColumn, CloudCog, Palette, Siren } from "lucide-react";
import { Section, SectionHeading, Highlight } from "@/components/ui/Section";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { WhatsAppAlertDemo } from "./heimdall/WhatsAppAlertDemo";
import { WhiteLabelDashboard } from "./heimdall/WhiteLabelDashboard";

function IconChip({ icon: Icon }: { icon: React.ElementType }) {
  return (
    <span className="grid size-11 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
      <Icon className="size-5" />
    </span>
  );
}

function CardText({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <p className="text-[15px] leading-relaxed text-slate-400">{children}</p>
    </div>
  );
}

export const HeimdallAdvantages: React.FC = () => {
  return (
    <Section id="vantagens">
      <Reveal>
        <SectionHeading
          title={
            <>
              As vantagens que o <Highlight>Heimdall</Highlight> oferece
            </>
          }
          description="O próximo salto da segurança eletrônica não é trocar tudo. É tornar o que já existe mais inteligente."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* Notificações: card alto com o WhatsApp recebendo alertas */}
        <Reveal className="md:row-span-2">
          <GlowCard className="flex h-full flex-col gap-6 p-8">
            <IconChip icon={BellRing} />
            <CardText title="Notificações personalizadas">
              Receba alertas instantâneos pelo nosso chatbot, conectado ao WhatsApp, ao Telegram e à central de
              monitoramento Moni.
            </CardText>
            <WhatsAppAlertDemo className="mt-auto flex justify-center pt-2" />
          </GlowCard>
        </Reveal>

        <Reveal delay={0.05}>
          <GlowCard className="flex h-full flex-col gap-6 p-8">
            <IconChip icon={ChartColumn} />
            <CardText title="Relatórios detalhados">
              Tenha controle total da segurança com relatórios abrangentes para uma gestão eficiente e de máxima
              proteção.
            </CardText>
          </GlowCard>
        </Reveal>

        <Reveal delay={0.1}>
          <GlowCard className="flex h-full flex-col gap-6 p-8">
            <IconChip icon={Siren} />
            <CardText title="Sistemas de alarme">
              Acione alarmes visuais e sonoros, como cornetas e giroflex, com placas de I/O KHOMP, Sonoff e Commbox ou com outras
              placas do mercado.
            </CardText>
          </GlowCard>
        </Reveal>

        {/* White Label: card largo com o painel trocando de marca */}
        <Reveal delay={0.15} className="md:col-span-2 lg:col-span-2">
          <GlowCard className="flex h-full flex-col gap-8 p-6 sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <IconChip icon={Palette} />
              <CardText title="White label" className="max-w-xl">
                Adapte nossas plataformas à identidade visual da sua empresa e ofereça uma experiência com a sua marca
                para clientes e colaboradores.
              </CardText>
            </div>
            <WhiteLabelDashboard className="mt-auto" />
          </GlowCard>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2 lg:col-span-3">
          <GlowCard className="flex h-full flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <IconChip icon={CloudCog} />
              <CardText title="Infraestrutura local ou em nuvem" className="max-w-2xl">
                Instale nosso software na sua própria infraestrutura ou use a nuvem, com segurança e redundância de
                dados, sem depender de terceiros.
              </CardText>
            </div>
            <ul className="flex shrink-0 flex-wrap gap-2">
              {["Nuvem", "Local", "Híbrido"].map((tag) => (
                <li key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-slate-300">
                  {tag}
                </li>
              ))}
            </ul>
          </GlowCard>
        </Reveal>
      </div>
    </Section>
  );
};

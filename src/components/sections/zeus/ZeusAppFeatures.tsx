import React from "react";
import { Check, CloudUpload, History, Video, type LucideIcon } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight, Section, SectionHeading } from "@/components/ui/Section";

type Feature = {
  title: string;
  desc: string;
  tag: string;
  icon: LucideIcon;
};

const FEATURES: Feature[] = [
  {
    title: "Todos os dados na nuvem ou local",
    desc: "Seus vídeos e metadados são salvos diretamente em servidores criptografados de alta disponibilidade, com redundância geográfica.",
    tag: "Escolha sua infraestrutura de operação",
    icon: CloudUpload,
  },
  {
    title: "Ao vivo de qualquer lugar",
    desc: "Assista às câmeras em tempo real pelo celular, com mosaico de câmeras e troca rápida entre os ambientes.",
    tag: "Vídeo ao vivo no celular do seu cliente",
    icon: Video,
  },
  {
    title: "Gravação mínima de 1 dia",
    desc: "Tenha a segurança de que todos os vídeos serão armazenados por pelo menos 24 horas. Para operações críticas, é possível configurar retenção de até 30 dias.",
    tag: "Retenção de até 30 dias",
    icon: History,
  },
];

export const ZeusAppFeatures: React.FC = () => {
  return (
    <Section id="recursos">
      <SectionHeading
        title={
          <>
            Funções do aplicativo <Highlight>Zeus</Highlight>
          </>
        }
        description="Tenha toda a robustez de nossos servidores de videomonitoramento de nível militar diretamente em suas mãos."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {FEATURES.map(({ title, desc, tag, icon: Icon }, i) => (
          <Reveal key={title} delay={i * 0.08} className="flex">
            <GlowCard className="flex w-full flex-col p-7 md:p-8">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
                <Icon className="size-5" aria-hidden />
              </span>

              <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-400">{desc}</p>

              <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-200">
                <Check className="size-4 shrink-0 text-brand-400" aria-hidden />
                {tag}
              </p>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

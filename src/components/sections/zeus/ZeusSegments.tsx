import React from "react";
import Image from "next/image";
import { Building2, Factory, GraduationCap, House, Store, type LucideIcon } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight, Section, SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

type Segment = {
  title: string;
  desc: string;
  icon: LucideIcon;
  image: string;
  /** Distribuição em bento no desktop (6 colunas). */
  span: string;
};

const SEGMENTS: Segment[] = [
  {
    title: "Indústria",
    desc: "Gravação em nuvem e alertas de intrusão (pessoas, veículos e animais) para proteção de perímetros e galpões industriais.",
    icon: Factory,
    image: "/assets/images/expertise-images/industria-1-768x486.webp",
    span: "lg:col-span-3",
  },
  {
    title: "Torres comerciais",
    desc: "Plataforma web para gestão centralizada de clientes e aplicativo em tempo real para os locatários das salas.",
    icon: Building2,
    image: "/assets/images/expertise-images/monitoramento-1-768x486.webp",
    span: "lg:col-span-3",
  },
  {
    title: "Escolas",
    desc: "Monitoramento contínuo com gravação segura e detecção de invasões, garantindo a proteção do ambiente escolar.",
    icon: GraduationCap,
    image: "/assets/images/expertise-images/escola_futurista-768x486.webp",
    span: "lg:col-span-2",
  },
  {
    title: "Condomínios",
    desc: "Aplicativo whitelabel (com sua marca) para os moradores acompanharem as câmeras ao vivo e as gravações das áreas comuns.",
    icon: House,
    image: "/assets/images/expertise-images/condominio768x468.webp",
    span: "lg:col-span-2",
  },
  {
    title: "Varejo",
    desc: "Gestão de múltiplas lojas no painel web, gravação 24/7 e detecção de intrusos fora do horário comercial.",
    icon: Store,
    image: "/assets/images/expertise-images/varejo-carros-768x486.jpg",
    span: "sm:col-span-2 lg:col-span-2",
  },
];

export const ZeusSegments: React.FC = () => {
  return (
    <Section id="segmentos">
      <SectionHeading
        title={
          <>
            Onde posso usar o <Highlight>Zeus Vision</Highlight>?
          </>
        }
        description="Nossa tecnologia de videomonitoramento em nuvem foi pensada para se adaptar a diferentes exigências de controle e segurança."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {SEGMENTS.map(({ title, desc, icon: Icon, image, span }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.08} className={cn("flex", span)}>
            <GlowCard className="flex w-full flex-col p-2.5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 px-4 pb-5 pt-5 md:px-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                </div>
                <p className="text-[15px] leading-relaxed text-slate-400">{desc}</p>
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

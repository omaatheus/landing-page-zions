import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Building2, Car, DoorOpen, Fence } from "lucide-react";
import { Section, SectionHeading, Highlight } from "@/components/ui/Section";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Environment = {
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
  image?: { src: string; alt: string };
};

const FEATURED_OUTDOOR: Environment = {
  icon: Fence,
  title: "Segurança além dos muros",
  desc: "Proteção de perímetros externos, monitoramento inteligente de guaritas de entrada, piscinas e áreas de lazer fora do horário permitido. Nossa IA filtra falsos alarmes causados por chuva ou pequenos animais e foca apenas em intrusões reais.",
  tags: ["Perímetros", "Guaritas", "Monitoramento 24/7"],
  image: {
    src: "/assets/images/expertise-images/industria-1-768x486.webp",
    alt: "Complexo industrial iluminado à noite com cerca perimetral em primeiro plano",
  },
};

const GATES: Environment = {
  icon: DoorOpen,
  title: "Guaritas e portarias",
  desc: "Rastreamento e auditoria em tempo real dos acessos de veículos e pedestres.",
  tags: ["Veículos", "Pedestres"],
};

const LPR: Environment = {
  icon: Car,
  title: "Radares LPR inteligentes",
  desc: "Leitura de placas veiculares em alta velocidade, com integração a listas de bloqueio e de permissão.",
  tags: ["Leitura de placas", "Listas de acesso"],
};

const FEATURED_INDOOR: Environment = {
  icon: Building2,
  title: "Conhecendo seu ambiente",
  desc: "Inteligência aplicada a ambientes internos corporativos e industriais. Monitore aglomerações em tempo real, gerencie fluxos de entrada e saída e crie cercas virtuais em áreas restritas ou de alto risco, detectando acessos não autorizados imediatamente.",
  tags: ["Áreas restritas", "Aglomerações", "Cercas virtuais"],
  image: {
    src: "/assets/images/expertise-images/varejo-carros-768x486.jpg",
    alt: "Ambiente corporativo interno com circulação de pessoas",
  },
};

function IconChip({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
      <Icon className="size-5" aria-hidden />
    </span>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full bg-white/[0.05] px-3 py-1 text-sm text-slate-300">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ env, reverse }: { env: Environment; reverse?: boolean }) {
  return (
    <GlowCard className="grid h-full gap-2 p-3 md:grid-cols-2">
      <div className={cn("flex flex-col p-5 md:p-6", reverse && "md:order-2")}>
        <IconChip icon={env.icon} />
        <h3 className="mt-6 text-xl font-semibold text-white md:text-2xl">{env.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{env.desc}</p>
        <Tags tags={env.tags} />
      </div>
      {env.image && (
        <div className="relative min-h-60 overflow-hidden rounded-2xl">
          <Image
            src={env.image.src}
            alt={env.image.alt}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover/card:scale-[1.03]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent"
          />
        </div>
      )}
    </GlowCard>
  );
}

function CompactCard({ env }: { env: Environment }) {
  return (
    <GlowCard className="flex h-full flex-col p-8">
      <IconChip icon={env.icon} />
      <h3 className="mt-6 text-xl font-semibold text-white">{env.title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-400">{env.desc}</p>
      <Tags tags={env.tags} />
    </GlowCard>
  );
}

export function HeimdallEnvironments() {
  return (
    <Section id="ambientes">
      <Reveal>
        <SectionHeading
          title={
            <>
              Soluções para <Highlight>qualquer infraestrutura</Highlight>.
            </>
          }
          description="Dos perímetros industriais complexos às áreas restritas corporativas, o Heimdall oferece visibilidade absoluta."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Reveal className="h-full lg:col-span-2">
          <FeaturedCard env={FEATURED_OUTDOOR} />
        </Reveal>
        <Reveal delay={0.08} className="h-full">
          <CompactCard env={GATES} />
        </Reveal>
        <Reveal delay={0.08} className="h-full">
          <CompactCard env={LPR} />
        </Reveal>
        <Reveal delay={0.16} className="h-full lg:col-span-2">
          <FeaturedCard env={FEATURED_INDOOR} reverse />
        </Reveal>
      </div>
    </Section>
  );
}

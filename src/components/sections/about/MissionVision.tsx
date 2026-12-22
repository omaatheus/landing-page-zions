import React from "react";
import Image from "next/image";
import { Eye, Gem, Quote, Target, type LucideIcon } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight, Section } from "@/components/ui/Section";

// Textos do site institucional (zionsvision.com/sobre-a-zions)
const ITEMS: { icon: LucideIcon; title: string; text: string; tags?: string[] }[] = [
  {
    icon: Target,
    title: "Nossa missão",
    text: "Revolucionar o mercado de segurança e análise de dados, oferecendo soluções acessíveis, precisas e práticas, além de democratizar o acesso à inteligência artificial visual.",
  },
  {
    icon: Eye,
    title: "Nossa visão",
    text: "Ser uma empresa consolidada no mercado de soluções com inteligência artificial, inovando constantemente em tecnologia de análise de imagem para prevenir e monitorar ameaças em diversos ambientes.",
  },
  {
    icon: Gem,
    title: "Nossos valores",
    text: "Entregamos soluções de alta qualidade, focadas em produtividade e sem desperdício de tempo e recursos, e nos adaptamos rápido às mudanças do mercado.",
    tags: ["Qualidade", "Produtividade", "Agilidade", "Transparência", "Respeito"],
  },
];

export function MissionVision() {
  return (
    <Section id="missao">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal className="flex flex-col items-start gap-6 lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
            Somos guiados por <Highlight>valores inegociáveis</Highlight>
          </h2>
          <p className="text-lg leading-relaxed text-slate-300">
            Enxergamos o mundo de um jeito totalmente novo: mais seguro e além das câmeras.
          </p>
          <p className="leading-relaxed text-slate-400">
            Toda a nossa expertise é focada em soluções que conectam pessoas a uma vida tranquila de maneira fácil,
            inteligente e eficiente. Nós nos pautamos nisso diariamente, em todas as decisões.
          </p>

          {/* Palavra da liderança, com foto em destaque */}
          <figure className="mt-4 grid w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-brand-500/10 to-transparent sm:grid-cols-2">
            <div className="relative aspect-[4/5] sm:aspect-auto sm:min-h-[27rem]">
              <Image
                src="/assets/images/team/gustavo-lima.webp"
                alt="Gustavo Lima, Head Comercial da Zions Vision, palestrando em um evento de segurança eletrônica"
                fill
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-[50%_20%]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-navy-950/30"
              />
            </div>
            <div className="flex flex-col p-7">
              <Quote className="size-6 text-brand-300" aria-hidden />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-white">
                Não queremos oferecer só o que existe de melhor no mercado, mas também inspirar confiança e impulsionar o
                sucesso dos nossos parceiros.
              </blockquote>
              <figcaption className="mt-6 flex flex-col">
                <span className="font-semibold text-white">Gustavo Lima</span>
                <span className="text-sm text-slate-400">Head Comercial</span>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <div className="flex flex-col gap-5">
          {ITEMS.map(({ icon: Icon, title, text, tags }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <GlowCard className="flex flex-col gap-5 p-8 sm:flex-row sm:gap-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-400">{text}</p>
                  {tags && (
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {tags.map((t) => (
                        <li key={t} className="rounded-full bg-white/[0.05] px-3 py-1 text-sm text-slate-300">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

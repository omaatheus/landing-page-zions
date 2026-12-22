import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight, Section, SectionHeading } from "@/components/ui/Section";
import { whatsappLink } from "@/constants/site";
import { SOLUTION_HREF, VERTICALS, type Vertical } from "@/constants/verticals";
import { cn } from "@/lib/utils";

function IconChip({ icon: Icon }: { icon: Vertical["icon"] }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
      <Icon className="size-5" aria-hidden />
    </span>
  );
}

function AnalyticChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Analíticos mais usados">
      {items.map((a) => (
        <li key={a} className="rounded-full bg-white/[0.05] px-3 py-1 text-sm text-slate-300">
          {a}
        </li>
      ))}
    </ul>
  );
}

function SolutionLinks({ vertical }: { vertical: Vertical }) {
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
      Soluções:
      {vertical.solutions.map((s) => (
        <Link
          key={s}
          href={SOLUTION_HREF[s]}
          className="inline-flex items-center gap-1 font-medium text-brand-300 transition-colors hover:text-white"
        >
          {s}
          <ArrowUpRight className="size-3.5" aria-hidden />
        </Link>
      ))}
    </span>
  );
}

function talkLink(v: Vertical) {
  return whatsappLink(`Olá! Gostaria de saber mais sobre as soluções da Zions Vision para ${v.name.toLowerCase()}.`);
}

/** Foto do segmento ou, quando não houver, painel com logos de integrações. */
function Media({ vertical }: { vertical: Vertical }) {
  if (vertical.image) {
    return (
      <div className="relative min-h-64 overflow-hidden rounded-2xl">
        <Image
          src={vertical.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover/card:scale-[1.03]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-64 flex-col items-center justify-center gap-10 overflow-hidden rounded-2xl bg-navy-900 px-8 py-12">
      <div aria-hidden className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/20 blur-[80px]" />
      <p className="relative text-sm text-slate-400">Integrado aos programas</p>
      <div className="relative flex flex-col items-center gap-10">
        {vertical.logos?.map((logo) => (
          <Image
            key={logo.src}
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            style={{ height: logo.displayHeight, width: "auto" }}
            className="max-w-full object-contain brightness-0 invert"
          />
        ))}
      </div>
    </div>
  );
}

function FeaturedVertical({ vertical, reverse }: { vertical: Vertical; reverse: boolean }) {
  return (
    <GlowCard
      as="article"
      id={vertical.id}
      className="grid gap-2 p-3 md:grid-cols-2"
      aria-labelledby={`${vertical.id}-title`}
    >
      <div className={cn("flex flex-col gap-6 p-5 md:p-8", reverse && "md:order-2")}>
        <div className="flex items-center gap-3">
          <IconChip icon={vertical.icon} />
          <span className="text-sm text-slate-400">{vertical.tag}</span>
        </div>

        <div className="flex flex-col gap-3">
          <h3 id={`${vertical.id}-title`} className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
            {vertical.name}
          </h3>
          <p className="text-[15px] leading-relaxed text-slate-400 md:text-base">{vertical.summary}</p>
        </div>

        <ul className="flex flex-col gap-3">
          {vertical.benefits.map((b) => (
            <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-slate-300">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                <Check className="size-3" aria-hidden />
              </span>
              {b}
            </li>
          ))}
        </ul>

        <AnalyticChips items={vertical.analytics} />

        <div className="mt-auto flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <SolutionLinks vertical={vertical} />
          <a
            href={talkLink(vertical)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-accent"
          >
            <MessageCircle className="size-4" aria-hidden />
            Falar sobre este segmento
          </a>
        </div>
      </div>

      <Media vertical={vertical} />
    </GlowCard>
  );
}

function CompactVertical({ vertical }: { vertical: Vertical }) {
  return (
    <GlowCard
      as="article"
      id={vertical.id}
      className="flex h-full flex-col gap-5 p-8"
      aria-labelledby={`${vertical.id}-title`}
    >
      <div className="flex items-center gap-3">
        <IconChip icon={vertical.icon} />
        <span className="text-sm text-slate-400">{vertical.tag}</span>
      </div>
      <h3 id={`${vertical.id}-title`} className="text-xl font-semibold tracking-tight text-white">
        {vertical.name}
      </h3>
      <p className="flex-1 text-[15px] leading-relaxed text-slate-400">{vertical.summary}</p>
      <AnalyticChips items={vertical.analytics} />
      <a
        href={talkLink(vertical)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-white transition-colors hover:text-accent"
      >
        <MessageCircle className="size-4" aria-hidden />
        Falar sobre este segmento
      </a>
    </GlowCard>
  );
}

export function VerticalShowcase() {
  const featured = VERTICALS.filter((v) => v.featured);
  const others = VERTICALS.filter((v) => !v.featured);

  return (
    <>
      <Section id="segmentos" className="pt-8 md:pt-10">
        <Reveal>
          <SectionHeading
            title={
              <>
                Onde nossas soluções <Highlight>fazem a diferença</Highlight>
              </>
            }
            description="Cada segmento tem riscos diferentes. Combinamos os analíticos do Heimdall e a gravação do Zeus Vision para resolver os desafios de cada um."
          />
        </Reveal>

        <div className="flex flex-col gap-6">
          {featured.map((v, i) => (
            <Reveal key={v.id}>
              <FeaturedVertical vertical={v} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </Section>

      {others.length > 0 && (
        <Section id="outros-segmentos" className="pt-0 md:pt-0">
          <Reveal>
            <SectionHeading
              title="E também em"
              description="Onde houver câmeras, a IA da Zions pode transformar imagens em ação."
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {others.map((v, i) => (
              <Reveal key={v.id} delay={i * 0.08} className="h-full">
                <CompactVertical vertical={v} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}

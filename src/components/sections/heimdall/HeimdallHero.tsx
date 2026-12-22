import Image from "next/image";
import { ArrowRight, BellRing, BrainCircuit, Cctv } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/constants/site";

const HIGHLIGHTS = [
  { icon: BrainCircuit, label: "Mais de 30 analíticos de vídeo" },
  { icon: Cctv, label: "Compatível com VMS, D-Guard e DVR" },
  { icon: BellRing, label: "Alertas em tempo real" },
];

export function HeimdallHero() {
  return (
    <section className="relative isolate w-full overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      <AuroraBackground />
      {/* Transição suave para o fundo da página */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy-950"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Texto */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Reveal delay={0.05}>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
              Sua plataforma de <Highlight>analíticos de imagens</Highlight> inteligente.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Transforme suas câmeras comuns em guardiãs, sempre um passo à frente. A inteligência artificial mais
              avançada e precisa que você já viu.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href={SITE.demoUrl} variant="primary" size="lg">
              Falar com especialista
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#analiticos-grid" variant="outline" size="lg">
              Ver módulos de analíticos
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 w-full">
            <ul className="flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-sm text-slate-300 backdrop-blur-md"
                >
                  <Icon className="size-4 text-brand-300" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Marca Heimdall */}
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[22rem] sm:max-w-md">
          <div className="relative aspect-square">
            <div
              aria-hidden
              className="absolute inset-[12%] rounded-full bg-brand-500/35 blur-[90px]"
            />
            <div
              aria-hidden
              className="absolute inset-[4%] rounded-full bg-gradient-to-b from-white/[0.07] to-white/[0.01] backdrop-blur-sm"
            />
            <Image
              src="/assets/images/heimdall.png"
              alt="Símbolo da plataforma Heimdall"
              width={378}
              height={385}
              preload
              sizes="(min-width: 1024px) 18rem, 14rem"
              className="absolute left-1/2 top-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_20px_60px_rgb(37_92_255/0.45)]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

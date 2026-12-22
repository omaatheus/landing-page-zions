import React from "react";
import { ArrowRight, Cloud, History, LayoutGrid, Radio } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/constants/site";

const HIGHLIGHTS = [
  { label: "Monitoramento em tempo real", icon: Radio },
  { label: "Reprodução de gravações", icon: History },
  { label: "Mosaico de câmeras", icon: LayoutGrid },
  { label: "Gravador em nuvem ou local", icon: Cloud },
];

export const ZeusHero: React.FC = () => {
  return (
    <section className="relative isolate flex min-h-[80vh] w-full items-center overflow-hidden pb-24 pt-36 md:pb-32 md:pt-44">
      <AuroraBackground />
      {/* Transição suave para a próxima seção */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy-950"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 text-center md:px-10">
        <Reveal className="flex flex-col items-center">
          {/* Logo Zeus Vision pintado com degradê vermelho (PNG usado como máscara) */}
          <div
            role="img"
            aria-label="Zeus Vision"
            className="mb-8 h-20 w-40 bg-gradient-to-br from-brand-300 via-brand-500 to-brand-700 drop-shadow-[0_0_30px_rgb(239_68_68/0.45)] sm:h-24 sm:w-48"
            style={{
              maskImage: "url(/assets/images/zeus-vision-logo.png)",
              WebkitMaskImage: "url(/assets/images/zeus-vision-logo.png)",
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "center",
              WebkitMaskPosition: "center",
            }}
          />
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            A maior plataforma de <Highlight>monitoramento e gravação</Highlight> em nuvem.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
            Multiplataforma e versátil. Realize todo o processo de monitoramento onde você estiver.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-10 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {HIGHLIGHTS.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm text-slate-200 backdrop-blur-md"
              >
                <Icon className="size-4 text-brand-300" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal
          delay={0.2}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <ButtonLink href={SITE.demoUrl} size="lg" className="w-full sm:w-auto">
            Converse com a nossa equipe
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
          </ButtonLink>
          <ButtonLink href="#calculadora-zeus" variant="outline" size="lg" className="w-full sm:w-auto">
            Dimensionar infraestrutura
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
};

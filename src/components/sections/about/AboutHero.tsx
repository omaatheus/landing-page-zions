import { ArrowRight } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Highlight } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/constants/site";

// Números do site institucional (zionsvision.com/sobre-a-zions)
const STATS = [
  { value: 20, prefix: "+", unit: "anos", label: "de experiência dos nossos profissionais" },
  { value: 70, prefix: "+", unit: "milhões", label: "de imagens processadas" },
  { value: 5100, prefix: "+", unit: "", label: "câmeras com a nossa IA" },
  { value: 30, prefix: "+", unit: "", label: "analíticos de imagens" },
];

/** Hero da página Sobre, com a faixa de números da empresa. */
export function AboutHero() {
  return (
    <section className="relative isolate w-full overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
      <AuroraBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy-950"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 text-center md:px-10">
        <Reveal delay={0.05}>
          <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            Redefinindo o futuro da segurança <Highlight>beyond the camera</Highlight>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Somos uma empresa brasileira de inteligência artificial e visão computacional, com IA própria, treinada
            pelo nosso time de mestres e doutores em Campinas/SP.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={SITE.demoUrl} variant="primary" size="lg">
            Falar com especialista
            <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
          </ButtonLink>
          <ButtonLink href="#parceria" variant="outline" size="lg">
            Seja nosso parceiro
          </ButtonLink>
        </Reveal>

        <Reveal delay={0.2} className="mt-16 w-full md:mt-20">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 rounded-3xl border border-white/[0.08] bg-white/[0.03] px-6 py-10 backdrop-blur-md md:grid-cols-4 md:px-10">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  <span className="text-brand-300">{s.prefix}</span>
                  <CountUp value={s.value} />
                  {s.unit && <span className="ml-1.5 text-lg font-medium text-brand-300 md:text-xl">{s.unit}</span>}
                </dd>
                <dd className="max-w-[12rem] text-sm leading-snug text-slate-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/constants/site";
import { VERTICALS } from "@/constants/verticals";

/** Hero da página de áreas de atuação, com atalhos para cada segmento. */
export function AreasHero() {
  return (
    <section className="relative isolate w-full overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
      <AuroraBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy-950"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center md:px-10">
        <Reveal delay={0.05}>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            Inteligência que se adapta a <Highlight>cada segmento</Highlight>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Do condomínio à indústria, da central de monitoramento à segurança pública: as mesmas câmeras, agora com
            uma IA treinada por nós para entender cada cenário.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={SITE.demoUrl} variant="primary" size="lg">
            Falar com especialista
            <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
          </ButtonLink>
          <ButtonLink href="#segmentos" variant="outline" size="lg">
            Ver segmentos
          </ButtonLink>
        </Reveal>

        {/* Atalhos para cada segmento */}
        <Reveal delay={0.2} className="mt-12 w-full">
          <nav aria-label="Segmentos">
            <ul className="flex flex-wrap justify-center gap-2.5">
              {VERTICALS.map(({ id, name, icon: Icon }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-sm text-slate-300 backdrop-blur-md transition-colors hover:border-brand-400/40 hover:text-white"
                  >
                    <Icon className="size-4 text-brand-300" aria-hidden />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}

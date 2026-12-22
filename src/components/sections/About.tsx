import React from "react";
import { ArrowRight, BadgeCheck, Cloud, Cpu, Lock, Settings2, Timer } from "lucide-react";
import { Section, Highlight } from "@/components/ui/Section";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

const stats = [
  { value: "20", suffix: "anos", label: "de expertise em IA e visão computacional" },
  { value: "30+", suffix: "", label: "analíticos de imagem disponíveis" },
  { value: "100%", suffix: "", label: "tecnologia desenvolvida no Brasil" },
];

const pillars = [
  { icon: Timer, title: "20 anos de expertise", text: "Experiência acumulada em pesquisa e aplicação de IA." },
  { icon: Settings2, title: "Soluções personalizadas", text: "Projetos adaptados ao cenário de cada cliente." },
  { icon: Cpu, title: "Tecnologia de ponta", text: "Desenvolvida 100% no Brasil, em Campinas/SP." },
  { icon: Cloud, title: "Modelo SaaS", text: "Plataforma como serviço, sempre atualizada e escalável." },
  { icon: Lock, title: "Segurança de dados", text: "Privacidade por padrão e conformidade com a LGPD." },
  { icon: BadgeCheck, title: "Homologado", text: "Validado pelos principais players do mercado." },
];

/**
 * Quem somos + pilares. Na home mostra os números e o link para a página
 * /sobre-a-zions; na própria página os números ficam numa faixa à parte.
 */
export const About: React.FC<{ showStats?: boolean; showLink?: boolean; id?: string }> = ({
  showStats = true,
  showLink = true,
  id = "sobre",
}) => {
  return (
    <Section id={id}>
      <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal className="flex flex-col items-start gap-6">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
            Especialistas em IA para <Highlight>imagens e vídeos</Highlight>
          </h2>
          <p className="text-lg leading-relaxed text-slate-300">
            Criamos soluções robustas baseadas em Inteligência Artificial e visão computacional, e estamos redefinindo o
            futuro da segurança <em className="not-italic text-white">beyond the camera</em>.
          </p>
          <p className="leading-relaxed text-slate-400">
            Sediada em Campinas/SP, a Zions reúne um time de mestres e doutores dedicado a democratizar o acesso à
            inteligência artificial visual, com tecnologia própria e suporte próximo de quem usa.
          </p>

          {showStats && (
            <dl className="mt-4 grid w-full grid-cols-3 gap-6 border-t border-white/[0.08] pt-8">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-2">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                    {s.value}
                    {s.suffix && <span className="ml-1 text-lg text-brand-300">{s.suffix}</span>}
                  </dd>
                  <dd className="text-sm leading-snug text-slate-400">{s.label}</dd>
                </div>
              ))}
            </dl>
          )}

          {showLink && (
            <ButtonLink href="/sobre-a-zions" variant="outline" className="mt-2">
              Conheça a Zions
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </ButtonLink>
          )}
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <GlowCard className="flex h-full flex-col gap-4 p-6">
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
                  <Icon className="size-5" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{text}</p>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
};

import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight, Section, SectionHeading } from "@/components/ui/Section";

// Depoimentos publicados no site institucional (zionsvision.com/sobre-a-zions)
const TESTIMONIALS = [
  {
    quote:
      "Vivenciei uma verdadeira virada de chave com a Zions. Prevenimos roubos em diversas construções que monitoramos, graças aos alertas em tempo real. A precisão e a eficácia dos analíticos transformaram a maneira como operamos, trazendo tranquilidade sem precedentes para os nossos clientes.",
    name: "Márcia Abbade",
    role: "Proprietária da Avatar",
    photo: "/assets/images/testimonials/marcia-abbade.webp",
  },
  {
    quote:
      "Como integrador, é essencial contar com parceiros que ofereçam não só tecnologia de ponta, mas também um suporte de qualidade. A precisão dos analíticos de imagens com IA fornecidos por eles é incomparável, o que nos permite entregar resultados consistentes e confiáveis aos nossos clientes.",
    name: "Gustavo Santos",
    role: "Integrador",
    photo: "/assets/images/testimonials/gustavo-santos.webp",
  },
  {
    quote:
      "Tenho testemunhado a revolução que a IA está trazendo para a segurança em condomínios, e a parceria com a Zions tem sido essencial nesse processo. A operação se tornou mais ágil, com respostas mais rápidas a incidentes e redução notável dos riscos.",
    name: "Leandro Oliveira",
    role: "CTO da Agroplay",
    photo: "/assets/images/testimonials/leandro-oliveira.webp",
  },
];

export function Testimonials() {
  return (
    <Section id="depoimentos">
      <Reveal>
        <SectionHeading
          title={
            <>
              O que os nossos <Highlight>parceiros dizem</Highlight>
            </>
          }
          description="Relatos de quem usa a nossa tecnologia todos os dias."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08} className="h-full">
            <GlowCard as="figure" className="flex h-full flex-col gap-6 p-8">
              <Quote className="size-6 text-brand-300" aria-hidden />
              <blockquote className="flex-1 text-[15px] leading-relaxed text-slate-300">{t.quote}</blockquote>
              <figcaption className="flex items-center gap-3">
                <Image
                  src={t.photo}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover ring-2 ring-white/10"
                />
                <span className="flex flex-col">
                  <span className="font-semibold text-white">{t.name}</span>
                  <span className="text-sm text-slate-400">{t.role}</span>
                </span>
              </figcaption>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

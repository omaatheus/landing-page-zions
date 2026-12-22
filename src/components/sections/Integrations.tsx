import React from "react";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Section, SectionHeading, Highlight } from "@/components/ui/Section";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Logos: PNG com fundo transparente em public/assets/images/integrations/<arquivo>.
 * Enquanto o arquivo não existir, o card mostra o nome da empresa em texto.
 */
type Integration = {
  name: string;
  file: string;
  /** Dimensões reais do arquivo (já recortado, em 2x). */
  width: number;
  height: number;
  /** Altura exibida em px: ajustada por logo para equilibrar o peso visual. */
  displayHeight: number;
  description: string;
};

const groups: { title: string; items: Integration[] }[] = [
  {
    title: "Plataformas de monitoramento",
    items: [
      {
        name: "Segware",
        file: "segware.png",
        width: 480,
        height: 114,
        displayHeight: 40,
        description: "Os eventos detectados pela IA chegam direto ao software de monitoramento da sua central.",
      },
      {
        name: "Moni",
        file: "moni.png",
        width: 251,
        height: 72,
        displayHeight: 36,
        description: "Alertas integrados nativamente à central de monitoramento, sem retrabalho do operador.",
      },
    ],
  },
  {
    title: "Programas de segurança pública",
    items: [
      {
        name: "Muralha Paulista",
        file: "muralha-paulista.png",
        width: 480,
        height: 120,
        displayHeight: 42,
        description: "Integração com o programa de videomonitoramento do Governo do Estado de São Paulo.",
      },
      {
        name: "Smart Sampa",
        file: "smart-sampa.png",
        width: 398,
        height: 128,
        displayHeight: 48,
        description: "Integração com o programa de videomonitoramento da Prefeitura de São Paulo.",
      },
    ],
  },
];

const LOGO_DIR = "/assets/images/integrations";

function logoExists(file: string) {
  return fs.existsSync(path.join(process.cwd(), "public", LOGO_DIR, file));
}

function IntegrationCard({ item }: { item: Integration }) {
  const hasLogo = logoExists(item.file);
  return (
    <GlowCard className="flex h-full flex-col gap-6 p-7">
      <div className="flex h-14 items-center">
        {hasLogo ? (
          <Image
            src={`${LOGO_DIR}/${item.file}`}
            alt={item.name}
            width={item.width}
            height={item.height}
            style={{ height: item.displayHeight, width: "auto" }}
            // Logos uniformizados em branco para manter o visual institucional
            className="max-w-full object-contain object-left opacity-85 brightness-0 invert transition-opacity duration-300 group-hover/card:opacity-100"
          />
        ) : (
          <span className="font-display text-2xl font-semibold tracking-tight text-white">{item.name}</span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        {hasLogo && <h4 className="font-sans text-base font-semibold text-white">{item.name}</h4>}
        <p className="text-sm leading-relaxed text-slate-400">{item.description}</p>
      </div>
    </GlowCard>
  );
}

export const Integrations: React.FC = () => {
  return (
    <Section id="integracoes">
      <Reveal>
        <SectionHeading
          title={
            <>
              Integrado com <Highlight>quem protege</Highlight>
            </>
          }
          description="Nossos alertas chegam direto às principais plataformas de monitoramento do mercado e a programas de segurança pública, conectando a sua operação a quem responde às ocorrências."
        />
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-6">
        {groups.map((group, gi) => (
          <div key={group.title} className="flex flex-col gap-5">
            <h3 className="font-sans text-sm font-medium text-slate-400">{group.title}</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              {group.items.map((item, i) => (
                <Reveal key={item.name} delay={gi * 0.1 + i * 0.05} className="h-full">
                  <IntegrationCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

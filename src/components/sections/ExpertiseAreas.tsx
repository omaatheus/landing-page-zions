import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { VERTICALS } from "@/constants/verticals";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading, Highlight } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

// Destaques da home: segmentos com foto (fonte única em constants/verticals.ts)
const ITEMS = VERTICALS.filter((v) => v.featured && v.image).slice(0, 5);

export const ExpertiseAreas: React.FC = () => {
  return (
    <Section id="areas">
      <Reveal>
        <SectionHeading
          title={
            <>
              Descubra onde a Zions Vision <Highlight>faz a diferença</Highlight>
            </>
          }
          description="Soluções completas, sob medida para cenários complexos. Transformamos câmeras comuns em sentinelas automatizadas."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {ITEMS.map((item, i) => (
          <Reveal
            key={item.id}
            delay={i * 0.06}
            className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "md:col-span-2 lg:col-span-2")}
          >
            <Link
              href={`/areas-de-atuacao#${item.id}`}
              className="group relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl border border-white/[0.08] p-7 transition-colors duration-500 hover:border-brand-400/30 md:min-h-[26rem]"
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/0 transition-colors duration-500 group-hover:via-navy-950/60"
              />

              <span className="mb-auto self-start rounded-full border border-white/15 bg-navy-950/50 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
                {item.tag}
              </span>

              <div className="flex items-end justify-between gap-6">
                <div className="flex max-w-md flex-col gap-2">
                  <h3 className="text-2xl font-semibold tracking-tight">{item.name}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{item.summary}</p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-accent group-hover:text-navy-950">
                  <ArrowUpRight className="size-5" />
                  <span className="sr-only">Ver detalhes de {item.name}</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <ButtonLink href="/areas-de-atuacao" variant="outline" size="lg">
          Ver todas as áreas de atuação
          <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
        </ButtonLink>
      </Reveal>
    </Section>
  );
};

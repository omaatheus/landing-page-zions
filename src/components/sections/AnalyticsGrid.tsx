"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heimdallModules } from "@/data/heimdallModules";
import { Section, SectionHeading } from "@/components/ui/Section";
import { GlowCard } from "@/components/ui/GlowCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export const AnalyticsGrid: React.FC = () => {
  const pathname = usePathname();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    const onInit = () => {
      setSnaps(emblaApi.scrollSnapList());
      onSelect();
    };
    onInit();
    emblaApi.on("select", onSelect).on("reInit", onInit);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onInit);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const navButton =
    "grid size-11 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition-all hover:border-brand-400/40 hover:bg-brand-500 hover:text-white";

  return (
    <Section className="overflow-hidden">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <SectionHeading
            align="left"
            className="mb-0 md:mb-0"
            title="Vá além das câmeras com mais de 30 analíticos"
            description="Algoritmos de visão computacional que processam imagens em tempo real e oferecem uma visão 360º das áreas de segurança."
          />
        </Reveal>
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" onClick={scrollPrev} className={navButton} aria-label="Analítico anterior">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={scrollNext} className={navButton} aria-label="Próximo analítico">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      <div className="mt-12 overflow-hidden" ref={emblaRef}>
        <div className="-ml-5 flex touch-pan-y">
          {heimdallModules.map((item) => (
            <div
              key={item.id}
              className="min-w-0 flex-[0_0_85%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%]"
            >
              <GlowCard className="flex h-full flex-col p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-900">
                  {item.imageUrl && (
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 px-3 pb-4 pt-5">
                  <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{item.description}</p>
                </div>
              </GlowCard>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Navegação do carrossel">
          {snaps.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === selected}
              aria-label={`Ir para o analítico ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn(
                "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                i === selected ? "w-8 bg-brand-400" : "w-1.5 bg-white/20 hover:bg-white/40",
              )}
            />
          ))}
        </div>
        {pathname !== "/heimdall" && (
          <ButtonLink href="/heimdall" variant="outline">
            Conhecer o Heimdall
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
          </ButtonLink>
        )}
      </div>
    </Section>
  );
};

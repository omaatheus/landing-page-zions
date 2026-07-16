'use client';

import React, { useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { THEME } from '@/constants/theme';
import { heimdallModules } from '@/data/heimdallModules';
import { hexToRgba } from '@/utils/functions';


// Tech corner accent for individual cards
const CardCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-3 h-3 border-zionsCyan/30 transition-colors duration-300 group-hover:border-zionsCyan/80 z-20 ${className}`} />
);

export const AnalyticsGrid: React.FC = () => {
  // Configure Embla Carousel with Autoplay and 2-slide scrolling jumps
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      slidesToScroll: 1, 
      loop: true,
      align: 'start',
    },
    [Autoplay({ delay: 10000, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="relative w-full bg-zionsDark py-24 select-text">
      {/* Background Cyber Tech Grid Lines */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.02)} 1px, transparent 1px),
            linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.02)} 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-zionsDark to-transparent pointer-events-none z-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zionsDark to-transparent pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start mb-16 max-w-3xl">
          {/* Badge Tag */}
          <div className="mb-4 flex items-center gap-3">
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              Nossos analíticos de IA
            </span>
            <div className="h-[1px] w-12 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
            Módulos de <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zionsCyan">Analíticos Heimdall</span>
          </h2>
          <p className="text-slate-400 font-sans font-light leading-relaxed text-base sm:text-lg">
            Nossos algoritmos de visão computacional de última geração processam imagens em tempo real com precisão. Navegue por nossa suíte completa de módulos inteligentes.
          </p>
        </div>

        {/* CAROUSEL WRAPPER WITH SIDE BUTTONS */}
        <div className="relative px-2 lg:px-6">
          
          {/* Embla Viewport container */}
          <div className="overflow-hidden" ref={emblaRef}>
            {/* Embla Slides Container */}
            <div className="flex -mx-3">
              {heimdallModules.map((item) => {
                const isAtivo = item.status === 'ativo';

                return (
                  <div 
                    key={item.id} 
                    className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.333333%] lg:flex-[0_0_20%] px-3 min-w-0"
                  >
                    <Link
                      href={`/heimdall/${item.id}`}
                      className="bg-zionsBlue border border-zionsBlue hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 relative group flex flex-col p-5 overflow-hidden h-full cursor-pointer select-none"
                    >
                      {/* HUD Deco Corners */}
                      <CardCorner className="top-0 left-0 border-t border-l" />
                      <CardCorner className="top-0 right-0 border-t border-r" />
                      <CardCorner className="bottom-0 left-0 border-b border-l" />
                      <CardCorner className="bottom-0 right-0 border-b border-r" />

                      {/* CARD TOP IMAGE / SIMULATOR VIEWPORT */}
                      <div className="relative w-full aspect-[5/3] bg-zionsDark border border-zionsBlue group-hover:border-zionsCyan/30 transition-colors duration-300 mb-5 flex items-center justify-center overflow-hidden">
                        <Image
                          src={item.imageUrl || '/images/fallback-analytic.jpg'}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* HUD scanning overlay grids */}
                        <div 
                          className="absolute inset-0 opacity-15 pointer-events-none z-10"
                          style={{
                            backgroundImage: `
                              linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.15)} 1px, transparent 1px),
                              linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.15)} 1px, transparent 1px)
                            `,
                            backgroundSize: '10px 10px',
                          }}
                        />
                        
                        {/* HUD Viewport corner markers */}
                        <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 border-t border-l border-zionsCyan/40 z-10" />
                        <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 border-t border-r border-zionsCyan/40 z-10" />
                        <div className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 border-b border-l border-zionsCyan/40 z-10" />
                        <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 border-b border-r border-zionsCyan/40 z-10" />

                        {/* Sub-label showing system status */}
                        <div className="absolute bottom-1 right-2 font-mono text-[7px] text-zionsCyan/80 uppercase tracking-widest z-10 bg-zionsDark/95 border border-zionsBlue px-1 py-0.5">
                          {isAtivo ? 'CAM // ACTIVE' : 'CAM // STANDBY'}
                        </div>
                      </div>

                      {/* ANALYTIC TITLE */}
                      <h3 className="text-white text-base font-bold font-mono tracking-wide uppercase mb-2 group-hover:text-zionsCyan transition-colors duration-300">
                        {item.title}
                      </h3>

                      {/* ANALYTIC DESCRIPTION */}
                      <p className="text-slate-400 text-xs font-sans font-light leading-relaxed mb-6 flex-1">
                        {item.description}
                      </p>

                      {/* STATUS INDICATOR TAG (GREEN TECH OR RED STANDBY) */}
                      <div className="flex items-center justify-between pt-4 border-t border-zionsDark/80 mt-auto">
                        {isAtivo ? (
                          <div className="flex items-center gap-1 border border-zionsGreen/30 bg-zionsGreen/5 px-2 py-0.5 rounded-sm text-zionsGreen text-[8px] font-mono tracking-wider font-semibold">
                            <span className="w-1 h-1 rounded-full bg-zionsGreen animate-pulse" />
                            ATIVADO
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 border border-zionsRed/30 bg-zionsRed/5 px-2 py-0.5 rounded-sm text-zionsRed text-[8px] font-mono tracking-wider font-semibold">
                            <span className="w-1 h-1 rounded-full bg-zionsRed" />
                            INATIVO
                          </div>
                        )}
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* HUD Styled Navigation Controls */}
          {/* Float Prev Button */}
          <button 
            onClick={scrollPrev}
            className="absolute top-1/2 -left-2 lg:-left-6 -translate-y-1/2 bg-zionsBlue/95 border border-zionsCyan/30 hover:border-zionsCyan hover:bg-zionsCyan hover:text-zionsDark text-zionsCyan hover:shadow-cyan-glow transition-all duration-300 w-10 h-10 flex items-center justify-center rounded-none z-30 select-none cursor-pointer"
            aria-label="Anterior"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Float Next Button */}
          <button 
            onClick={scrollNext}
            className="absolute top-1/2 -right-2 lg:-right-6 -translate-y-1/2 bg-zionsBlue/95 border border-zionsCyan/30 hover:border-zionsCyan hover:bg-zionsCyan hover:text-zionsDark text-zionsCyan hover:shadow-cyan-glow transition-all duration-300 w-10 h-10 flex items-center justify-center rounded-none z-30 select-none cursor-pointer"
            aria-label="Próximo"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

        </div>

      </div>
    </section>
  );
};

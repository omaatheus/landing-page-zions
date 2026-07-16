'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { THEME } from '@/constants/theme';

import { ExpertiseItems as items } from '@/constants/expertise-areas';

export const ExpertiseAreas: React.FC = () => {

  return (
    <section id="areas-atuacao" className="relative w-full bg-zionsDark py-24 select-text">
      {/* Background HUD accents */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 240, 255, 0.015) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 240, 255, 0.015) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          {/* Badge Tag */}
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              ÁREAS DE ATUAÇÃO
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans">
            Descubra onde a Zions Vision faz a diferença.
          </h2>
          <p className="text-slate-400 font-sans font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Soluções completas sob medida para os cenários mais complexos. Transformamos suas câmeras comuns em sentinelas automatizadas.
          </p>
        </div>

        {/* RESPONSIVE AUTO-FIT CSS GRID */}
        <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="group relative flex flex-col justify-end min-h-[380px] p-8 border border-zionsBlue hover:border-zionsCyan/50 transition-all duration-300 overflow-hidden bg-zionsBlue/20"
            >
              {/* Background Image with Dark Overlay */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={item.imageUrl || '/images/fallback-analytic.jpg'}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-25 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zionsDark via-zionsDark/75 to-transparent z-10" />
              </div>

              {/* HUD Card Corner Brackets */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-zionsCyan/40 group-hover:border-zionsCyan transition-colors duration-300 z-10" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-zionsCyan/40 group-hover:border-zionsCyan transition-colors duration-300 z-10" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-zionsCyan/40 group-hover:border-zionsCyan transition-colors duration-300 z-10" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-zionsCyan/40 group-hover:border-zionsCyan transition-colors duration-300 z-10" />

              {/* Card Content */}
              <div className="relative z-20 flex flex-col items-start gap-4">
                {/* Category tag */}
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-zionsCyan rounded-full group-hover:animate-ping" />
                  <span className="font-mono text-[9px] font-bold tracking-widest text-zionsCyan uppercase">
                    {item.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-sans text-white tracking-tight leading-snug group-hover:text-zionsCyan transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-350 text-xs font-sans font-light leading-relaxed mb-2">
                  {item.description}
                </p>

                {/* CTA Action button */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => window.location.href = `#contato`}
                  className="mt-2 w-full sm:w-auto"
                >
                  Saiba Mais
                </Button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

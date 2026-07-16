'use client';

import React from 'react';
import { THEME } from '@/constants/theme';
import Image from 'next/image';

interface Partner {
  id: string;
  name: string;
  sub: string;
  logo: string;
}

export const Partners: React.FC = () => {
  const partners: Partner[] = [
    {
      id: 'tip',
      name: 'TIP Brasil',
      sub: 'Telecomunicações',
      logo: '/assets/images/tip-logo.png'
    },
    {
      id: 'letmein',
      name: 'LETMEIN',
      sub: 'Controle de Acesso',
      logo: '/assets/images/letmein-logo.png'
    },
    {
      id: 'avatar',
      name: 'AVATAR SEGURANÇA',
      sub: 'Empresa de Segurança',
      logo: '/assets/images/avatar-logo.png'
    },
  ];

  return (
    <section className="relative w-full bg-zionsDark py-12 border-y border-zionsBlue overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16">
        
        {/* Label Left side */}
        <div className="flex-shrink-0 flex items-center gap-3">
          <span className="w-1.5 h-1.5 bg-zionsCyan rounded-full animate-pulse" />
          <span className="font-mono text-[10px] text-zionsCyan/60 tracking-[0.2em] uppercase font-bold">
            PARCEIROS 
          </span>
          <div className="h-8 w-[1px] bg-zionsBlue hidden md:block ml-4" />
        </div>

        {/* Infinite Scroll Marquee Container */}
        <div className="flex-1 overflow-hidden relative">
          {/* Subtle gradient shields to block hard cut edges */}
          <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-zionsDark to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-zionsDark to-transparent z-20 pointer-events-none" />

          {/* Scrolling Flex row (Double items mapped for seamless loop) */}
          <div className="flex w-max gap-12 items-center animate-marquee hover:[animation-play-state:paused]">
            
            {/* First Set */}
            {partners.map((partner) => (
              <div 
                key={`${partner.id}-1`} 
                className="flex items-center gap-4 bg-zionsBlue/30 border border-zionsBlue px-5 py-2.5 transition-all duration-300 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:border-zionsCyan/30 hover:bg-zionsBlue/60 cursor-pointer"
              >
                <div className="flex-shrink-0">
                  <Image src={partner.logo} alt={partner.name} width={80} height={32} />
                </div>
                <div className="flex flex-col text-left font-mono">
                  <span className="text-[11px] font-bold tracking-wider text-slate-200">{partner.name}</span>
                  <span className="text-[8px] tracking-widest text-zionsCyan/50">{partner.sub}</span>
                </div>
              </div>
            ))}

            {/* Duplicate Set */}
            {partners.map((partner) => (
              <div 
                key={`${partner.id}-2`} 
                className="flex items-center gap-4 bg-zionsBlue/30 border border-zionsBlue px-5 py-2.5 transition-all duration-300 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:border-zionsCyan/30 hover:bg-zionsBlue/60 cursor-pointer"
              >
                <div className="flex-shrink-0">
                  <Image src={partner.logo} alt={partner.name} width={80} height={32} />
                </div>
                <div className="flex flex-col text-left font-mono">
                  <span className="text-[11px] font-bold tracking-wider text-slate-200">{partner.name}</span>
                  <span className="text-[8px] tracking-widest text-zionsCyan/50">{partner.sub}</span>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

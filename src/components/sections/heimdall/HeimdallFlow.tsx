'use client';

import React from 'react';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';
import Image from 'next/image';

const CardCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-2.5 h-2.5 border-zionsCyan/35 transition-colors duration-300 group-hover:border-zionsCyan/80 z-20 pointer-events-none ${className}`} />
);

export const HeimdallFlow: React.FC = () => {

  return (
    <section className="relative w-full bg-transparent py-24 select-text border-t border-b border-zionsBlue/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-20 max-w-3xl mx-auto">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              FLUXO DE INTEGRAÇÃO
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans">
            Nossa IA em <span className="text-zionsCyan">qualquer lugar</span>.
          </h2>
          <p className="text-slate-400 font-sans font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Desde a aquisição das imagens das suas câmeras de segurança legadas até a resposta em tempo real no dashboard ou celular.
          </p>
        </div>

       <Image src="/assets/images/Diagrama-3_Transparente.webp" alt="Heimdall Flow" width={1200} height={600} />

      </div>
    </section>
  );
};

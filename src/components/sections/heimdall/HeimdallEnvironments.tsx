'use client';

import React from 'react';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

const CardCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-3 h-3 border-zionsCyan/25 transition-colors duration-300 group-hover:border-zionsCyan/75 z-20 pointer-events-none ${className}`} />
);

export const HeimdallEnvironments: React.FC = () => {
  return (
    <section className="relative w-full bg-transparent py-24 select-text">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              CENÁRIOS & AMBIENTES
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans">
            Soluções para <span className="text-zionsCyan">qualquer infraestrutura</span>.
          </h2>
          <p className="text-slate-400 font-sans font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Dos perímetros industriais complexos às áreas restritas corporativas, o Heimdall oferece visibilidade absoluta.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[240px] md:auto-rows-[280px]">
          
          {/* CARD 1: SEGURANÇA ALÉM DOS MUROS (Horizontal Span 4 columns on md) */}
          <div className="group relative flex flex-col justify-between p-8 bg-zionsBlue/80 border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-4 md:row-span-1 overflow-hidden">
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            <div className="flex flex-col gap-3 max-w-xl z-10 text-left">
              <span className="font-mono text-[9px] text-zionsCyan font-bold tracking-widest uppercase">
                SCENARIO // 01 // OUTDOOR
              </span>
              <h3 className="text-lg md:text-2xl font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                Segurança Além dos Muros
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                Proteção implacável de perímetros externos, monitoramento inteligente de guaritas de entrada, piscinas e áreas de lazer fora de horário permitido. Nossa IA filtra falsos alarmes causados por chuva ou animais pequenos, focando apenas em intrusões reais.
              </p>
            </div>

            <div className="flex justify-between items-center mt-4 border-t border-zionsDark/60 pt-4 font-mono text-[8px] text-slate-500 tracking-wider">
              <span>LOC // PERÍMETROS & GUARITAS</span>
              <span className="text-zionsYellow animate-pulse">SYSTEM // ARMED // 24/7</span>
            </div>
            
            {/* Tech background crosshair details */}
            <div className="absolute right-4 top-4 opacity-5 pointer-events-none">
              <svg className="w-40 h-40 text-zionsCyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="0.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2v20M2 12h20" />
              </svg>
            </div>
          </div>

          {/* CARD 2: GUARITAS & PORTARIAS (2 columns on md) */}
          <div className="group relative flex flex-col justify-between p-6 bg-zionsBlue/85 border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-2 md:row-span-1 overflow-hidden">
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            <div className="flex flex-col gap-2 z-10 text-left">
              <span className="font-mono text-[9px] text-zionsCyan font-bold tracking-widest uppercase">
                SCENARIO // 02 // LOGISTICS
              </span>
              <h3 className="text-md md:text-lg font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                Guaritas & Portarias
              </h3>
              <p className="text-slate-400 text-xs font-sans font-light leading-relaxed">
                Rastreamento e auditoria em tempo real de acessos de veículos e pedestres.
              </p>
            </div>

            <div className="flex justify-between items-center mt-2 border-t border-zionsDark/60 pt-3 font-mono text-[8px] text-slate-500 tracking-wider">
              <span>LOC // GATE 01 - 04</span>
              <span className="text-zionsGreen font-bold">ONLINE</span>
            </div>
          </div>

          {/* CARD 3: RADARES LPR INTELIGENTE (2 columns on md) */}
          <div className="group relative flex flex-col justify-between p-6 bg-zionsBlue/85 border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-2 md:row-span-1 overflow-hidden">
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            <div className="flex flex-col gap-2 z-10 text-left">
              <span className="font-mono text-[9px] text-zionsCyan font-bold tracking-widest uppercase">
                SCENARIO // 03 // VEHICLES
              </span>
              <h3 className="text-md md:text-lg font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                Radares LPR Inteligentes
              </h3>
              <p className="text-slate-400 text-xs font-sans font-light leading-relaxed">
                Leitura de placas veiculares de alta velocidade com integração a listas pretas e brancas de tráfego.
              </p>
            </div>

            <div className="flex justify-between items-center mt-2 border-t border-zionsDark/60 pt-3 font-mono text-[8px] text-slate-500 tracking-wider">
              <span>LOC // HIGHWAY SCAN</span>
              <span className="text-zionsGreen font-bold">ONLINE</span>
            </div>
          </div>

          {/* CARD 4: CONHECENDO SEU AMBIENTE (Horizontal Span 4 columns on md) */}
          <div className="group relative flex flex-col justify-between p-8 bg-zionsBlue/80 border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-4 md:row-span-1 overflow-hidden">
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            <div className="flex flex-col gap-3 max-w-xl z-10 text-left">
              <span className="font-mono text-[9px] text-zionsCyan font-bold tracking-widest uppercase">
                SCENARIO // 04 // INDOOR
              </span>
              <h3 className="text-lg md:text-2xl font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                Conhecendo seu Ambiente
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                Inteligência aplicada a ambientes corporativos e industriais internos. Monitore aglomerações perigosas em tempo real, gerencie fluxos de entrada e saída, e crie cercas virtuais em áreas restritas ou de alto risco, detectando acessos não autorizados imediatamente.
              </p>
            </div>

            <div className="flex justify-between items-center mt-4 border-t border-zionsDark/60 pt-4 font-mono text-[8px] text-slate-500 tracking-wider">
              <span>LOC // ÁREAS RESTRITAS & AGOMERAÇÕES</span>
              <span className="text-zionsCyan font-bold">TRACKING // ACTIVE</span>
            </div>
            
            {/* Tech background graphic */}
            <div className="absolute right-8 top-8 opacity-5 pointer-events-none">
              <svg className="w-32 h-32 text-zionsCyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="0.5">
                <path d="M4 4h16v16H4zM9 9h6v6H9z" />
              </svg>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

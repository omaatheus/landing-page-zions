'use client';

import React from 'react';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

const CardCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-2 h-2 border-zionsCyan/20 transition-colors duration-300 group-hover:border-zionsCyan/70 z-20 pointer-events-none ${className}`} />
);

export const ZeusSegments: React.FC = () => {
  const segments = [
    {
      title: 'Indústria',
      desc: 'Gravação em nuvem e alertas de intrusão (pessoas, veículos e animais) para proteção de perímetros e galpões industriais.',
      icon: (
        <svg className="w-8 h-8 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 21V9.75M4.5 21V9.75M8.25 21v-3.75h7.5V21M2 22h20M9 6h6M4.5 9.75l7.5-6.75 7.5 6.75" />
        </svg>
      ),
    },
    {
      title: 'Torres Comerciais',
      desc: 'Plataforma web para gestão centralizada de clientes e aplicativo em tempo real para os locatários das salas.',
      icon: (
        <svg className="w-8 h-8 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21V12m7.5 9V3m-7.5 18H3.75a1.5 1.5 0 01-1.5-1.5V13.5a1.5 1.5 0 011.5-1.5h4.5m4.5 9h4.5m1.5-9h4.25a1.5 1.5 0 011.5 1.5V20.25a1.5 1.5 0 01-1.5 1.5H19.5" />
        </svg>
      ),
    },
    {
      title: 'Escolas',
      desc: 'Monitoramento contínuo com gravação segura e detecção de invasões, garantindo a proteção do ambiente escolar.',
      icon: (
        <svg className="w-8 h-8 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84a50.58 50.58 0 00-2.657.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-5.25 6.557v3.25m10.5-3.25a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0012 8.443m5.25 6.557v3.25" />
        </svg>
      ),
    },
    {
      title: 'Condomínios',
      desc: 'Aplicativo Whitelabel (com sua marca) para moradores e alertas precisos de intrusão em muros e áreas restritas.',
      icon: (
        <svg className="w-8 h-8 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      ),
    },
    {
      title: 'Varejo',
      desc: 'Gestão de múltiplas lojas no painel web, gravação 24/7 e detecção de intrusos fora do horário comercial.',
      icon: (
        <svg className="w-8 h-8 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative w-full bg-transparent py-24 select-text">
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.015)} 1px, transparent 1px),
            linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.015)} 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-zionsDark to-transparent pointer-events-none z-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zionsDark to-transparent pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              SEGMENTOS DE ATUAÇÃO
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans">
            Onde posso usar o <span className="text-zionsCyan">Zeus Vision</span>?
          </h2>
          <p className="text-slate-400 font-sans font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Nossa tecnologia de videomonitoramento em nuvem foi pensada para se adaptar a diferentes exigências de controle e segurança.
          </p>
        </div>

        {/* GRID OF SEGMENTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {segments.map((item) => (
            <div 
              key={item.title}
              className="group relative flex flex-col p-6 bg-zionsBlue/80 border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 min-h-[260px] justify-between"
            >
              {/* Tech corners */}
              <CardCorner className="top-0 left-0 border-t border-l" />
              <CardCorner className="top-0 right-0 border-t border-r" />
              <CardCorner className="bottom-0 left-0 border-b border-l" />
              <CardCorner className="bottom-0 right-0 border-b border-r" />

              {/* Icon Container */}
              <div className="w-12 h-12 bg-zionsDark/40 border border-zionsCyan/10 flex items-center justify-center mb-6 group-hover:border-zionsCyan/35 transition-colors duration-300">
                {item.icon}
              </div>

              {/* Title & Description */}
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="text-white font-mono text-sm font-bold uppercase group-hover:text-zionsCyan transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs font-sans font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="absolute bottom-2 right-4 font-mono text-[6px] text-zionsCyan/20 uppercase tracking-widest pointer-events-none mt-4">
                LOC_SEG // {item.title.toUpperCase().slice(0, 4)}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

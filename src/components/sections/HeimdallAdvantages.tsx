'use client';

import React from 'react';
import Image from 'next/image';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

// Corner deco accents for individual bento cards
const CardCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-2.5 h-2.5 border-zionsCyan/20 transition-colors duration-300 group-hover:border-zionsCyan/80 z-20 ${className}`} />
);

export const HeimdallAdvantages: React.FC = () => {
  return (
    <section className="relative w-full bg-zionsDark py-24 select-text">
      {/* Background Cyber Grid Lines */}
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
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          {/* Badge Tag */}
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              CONHEÇA MAIS
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans">
            As vantagens que o <span className="text-zionsCyan">Heimdall</span> oferece.
          </h2>
          <p className="text-slate-450 font-sans font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            O próximo salto da segurança eletrônica não é trocar tudo. É tornar o que já existe mais inteligente.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
          
          {/* CARD 1: NOTIFICAÇÕES PERSONALIZADAS (Vertical Span) */}
          <div className="group relative flex flex-col justify-between p-6 md:p-8 bg-zionsBlue border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-1 md:row-span-2 overflow-hidden min-h-[480px]">
            {/* Tech Corners */}
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            {/* Tech Icon top-right */}
            <div className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-sm text-zionsDark bg-zionsYellow shadow-yellow-glow z-20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-3 pr-8 z-10">
              <div className="font-mono text-[9px] font-bold tracking-widest text-zionsCyan uppercase">
                COMM // CHATBOT
              </div>
              <h3 className="text-lg md:text-xl font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                Notificações Personalizadas
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                Receba notificações instantaneamente através de nosso chatbot, totalmente conectado com WhatsApp, Telegram e até com a central de monitoramento Moni.
              </p>
            </div>

            {/* Mockup Phone Image */}
            <div className="mt-8 pt-4 w-full flex justify-center z-10 relative">
              <div className="relative w-full aspect-[9/16] max-w-[200px] bg-zionsDark border border-zionsCyan/10 rounded-sm overflow-hidden group-hover:border-zionsCyan/30 transition-colors duration-300">
                <Image
                  src="/assets/images/phone-heimdall-wpp-mockup.png"
                  alt="Notificações no Celular"
                  fill
                  sizes="(max-width: 640px) 150px, 200px"
                  className="object-cover object-top opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-zionsBlue to-transparent z-10" />
              </div>
            </div>
            
          </div>

          {/* CARD 2: RELATÓRIOS DETALHADOS */}
          <div className="group relative flex flex-col justify-between p-6 md:p-8 bg-zionsBlue border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-1 md:row-span-1 overflow-hidden min-h-[220px]">
            {/* Tech Corners */}
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            {/* Tech Icon top-right */}
            <div className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-sm text-zionsDark bg-zionsYellow shadow-yellow-glow z-20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-3 pr-8 z-10">
              <div className="font-mono text-[9px] font-bold tracking-widest text-zionsCyan uppercase">
                DADOS // ANALYTICS
              </div>
              <h3 className="text-lg font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                Relatórios Detalhados
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                Tenha o controle total da segurança com relatórios abrangentes para uma gestão eficiente e de máxima proteção.
              </p>
            </div>

          </div>

          {/* CARD 3: SISTEMAS DE ALARME */}
          <div className="group relative flex flex-col justify-between p-6 md:p-8 bg-zionsBlue border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-1 md:row-span-1 overflow-hidden min-h-[220px]">
            {/* Tech Corners */}
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            {/* Tech Icon top-right */}
            <div className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-sm text-zionsDark bg-zionsYellow shadow-yellow-glow z-20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-3 pr-8 z-10">
              <div className="font-mono text-[9px] font-bold tracking-widest text-zionsCyan uppercase">
                HARDWARE // I/O
              </div>
              <h3 className="text-lg font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                Sistemas de Alarme
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                Acione alarmes visuais e sonoros, como cornetas e giroflex, com nossa exclusiva placa de módulo I/O NIOBOX, ou utilize outras placas de mercado.
              </p>
            </div>

          </div>

          {/* CARD 5: INFRAESTRUTURA LOCAL */}
          <div className="group relative flex flex-col justify-between p-6 md:p-8 bg-zionsBlue border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-1 md:row-span-1 overflow-hidden min-h-[220px]">
            {/* Tech Corners */}
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            {/* Tech Icon top-right */}
            <div className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-sm text-zionsDark bg-zionsYellow shadow-yellow-glow z-20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
              </svg>
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-3 pr-8 z-10">
              <div className="font-mono text-[9px] font-bold tracking-widest text-zionsCyan uppercase">
                NUVEM // LOCAL
              </div>
              <h3 className="text-lg font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                Infraestrutura Local ou em Nuvem
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                Gerencie o seu hardware e tenha nosso software instalado na sua infraestrutura ou então utilize nosso software na nuvem, com total segurança e redundância de dados, sem depender de terceiros.
              </p>
            </div>

          </div>

          {/* CARD 4: WHITE LABEL (Horizontal Span) */}
          <div className="group relative flex flex-col p-6 md:p-8 bg-zionsBlue border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 md:col-span-2 lg:col-span-3 md:row-span-1 overflow-hidden justify-center min-h-[220px]">
            {/* Tech Corners */}
            <CardCorner className="top-0 left-0 border-t border-l" />
            <CardCorner className="top-0 right-0 border-t border-r" />
            <CardCorner className="bottom-0 left-0 border-b border-l" />
            <CardCorner className="bottom-0 right-0 border-b border-r" />

            {/* Tech Icon top-right */}
            <div className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-sm text-zionsDark bg-zionsYellow shadow-yellow-glow z-20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>

            {/* Flex Container for side-by-side or stacked layout */}
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between h-full w-full z-10">
              {/* Text side */}
              <div className="flex-1 pr-0 md:pr-4 flex flex-col justify-center gap-3">
                <div className="font-mono text-[9px] font-bold tracking-widest text-zionsCyan uppercase">
                  BRANDING // SUA MARCA
                </div>
                <h3 className="text-lg md:text-xl font-bold font-mono tracking-wide uppercase text-white group-hover:text-zionsCyan transition-colors duration-300">
                  White Label
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                  Adapte as nossas plataformas à identidade visual da sua empresa, oferecendo uma experiência personalizada para seus clientes e colaboradores.
                </p>
              </div>
              
              {/* Image side */}
              <div className="flex-1 w-full relative aspect-[16/9] md:max-w-[340px] lg:max-w-[400px] bg-zionsDark border border-zionsCyan/10 rounded-sm overflow-hidden group-hover:border-zionsCyan/30 transition-colors duration-300">
                <Image
                  src="/assets/images/dashboard-heimdall-page-mockup.png"
                  alt="Dashboard White Label"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-zionsDark/30 to-transparent z-10 pointer-events-none" />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

'use client';

import React from 'react';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

const CardCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-2.5 h-2.5 border-zionsCyan/25 transition-colors duration-300 group-hover:border-zionsCyan/80 z-20 pointer-events-none ${className}`} />
);

export const ZeusAppFeatures: React.FC = () => {
  const features = [
    {
      title: 'Todos os Dados na Nuvem ou Local',
      desc: 'Seus vídeos e metadados são salvos diretamente em servidores criptografados de alta disponibilidade, com redundância geográfica.',
      tag: 'Escolha sua infraestrutura de operação',
      icon: (
        <svg className="w-5 h-5 text-zionsCyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      )
    },
    {
      title: 'Alertas por IA',
      desc: 'Notificações push imediatas em caso de detecção de movimento suspeito, intrusões em áreas proibidas e cercas virtuais.',
      tag: 'Notificações no dispositivo do seu cliente',
      icon: (
        <svg className="w-5 h-5 text-zionsCyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      )
    },
    {
      title: 'Gravação Mínima de 1 Dia',
      desc: 'Tenha a segurança de que todos os vídeos serão armazenados por pelo menos 24 horas. Para operações críticas, é possível configurar retenção de até 30 dias.',
      tag: 'Retenção de até 30 dias',
      icon: (
        <svg className="w-5 h-5 text-zionsCyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative w-full bg-transparent py-24 select-text">
      {/* Background Cyber Mesh */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.01)} 1px, transparent 1px),
            linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.01)} 1px, transparent 1px)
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
              RECURSOS DO APLICATIVO
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans">
            Funções do Aplicativo <span className="text-zionsCyan">Zeus</span>
          </h2>
          <p className="text-slate-400 font-sans font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Tenha toda a robustez de nossos servidores de videomonitoramento de nível militar diretamente em suas mãos.
          </p>
        </div>

        {/* FEATURES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => {
            // If it is the 4th or 5th item on a 3-column desktop layout, we can let them span or center nicely.
            // Let's make them normal spans on lg, but we can balance the grid design.
            const isLastItems = index >= 3;
            
            return (
              <div 
                key={item.title}
                className={`group relative flex flex-col p-6 md:p-8 bg-zionsBlue/80 border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 min-h-[220px] justify-between ${
                  index === 3 ? 'lg:col-span-1 lg:col-start-1' : ''
                } ${
                  index === 4 ? 'lg:col-span-1 lg:col-start-2' : ''
                }`}
              >
                {/* Tech corners */}
                <CardCorner className="top-0 left-0 border-t border-l" />
                <CardCorner className="top-0 right-0 border-t border-r" />
                <CardCorner className="bottom-0 left-0 border-b border-l" />
                <CardCorner className="bottom-0 right-0 border-b border-r" />

                {/* Tech Code Title */}
                <div className="flex justify-between items-start mb-4">
                  <div className="font-mono text-[9px] text-zionsCyan/70 tracking-widest font-semibold uppercase">
                    {item.tag}
                  </div>
                  <div className="w-8 h-8 rounded-sm bg-zionsCyan/5 border border-zionsCyan/10 flex items-center justify-center text-zionsCyan group-hover:border-zionsCyan/45 transition-colors duration-300">
                    {item.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 mb-4">
                  <h3 className="text-white font-mono text-sm font-bold uppercase group-hover:text-zionsCyan transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs font-sans font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

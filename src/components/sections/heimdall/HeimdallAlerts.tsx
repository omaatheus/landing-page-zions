'use client';

import React from 'react';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

const CardCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-2.5 h-2.5 border-zionsCyan/25 transition-colors duration-300 group-hover:border-zionsCyan/80 z-20 pointer-events-none ${className}`} />
);

export const HeimdallAlerts: React.FC = () => {
  const alerts = [
    {
      title: 'Dashboard Operacional',
      desc: 'Painel completo em tempo real para controle de câmeras, gravação e disparo instantâneo de alertas.',
      tag: 'HUD // LIVE VIEW',
      icon: (
        <svg className="w-6 h-6 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
        </svg>
      )
    },
    {
      title: 'WhatsApp & Telegram',
      desc: 'Chatbots inteligentes que enviam frames de capturas, clipes de vídeos e relatórios analíticos em segundos.',
      tag: 'COMM // CHAT BOT',
      icon: (
        <svg className="w-6 h-6 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025 10.386 10.386 0 01-1.66-2.03C3.372 15.124 3 13.629 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
        </svg>
      )
    },
    {
      title: 'Plataforma Web',
      desc: 'Gerenciamento descentralizado, relatórios de auditoria e configurações de alertas em nuvem.',
      tag: 'CLOUD // DASHBOARD',
      icon: (
        <svg className="w-6 h-6 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 18c-5.523 0-10-4.477-10-10S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
      )
    },
    {
      title: 'Dispositivos I/O & Relés',
      desc: 'Integração física e automatizada com sirenes, refletores, portões, cancelas e relés industriais.',
      tag: 'HARDWARE // I/O CONNECT',
      icon: (
        <svg className="w-6 h-6 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.25 0h8.25m-8.25 0a8.25 8.25 0 1116.5 0" />
        </svg>
      )
    },
    {
      title: 'Integração Moni & Gear',
      desc: 'Comunicação nativa e direta com softwares de monitoramento e centrais de alarmes homologadas.',
      tag: 'INTEGRATION // RECEIVER',
      icon: (
        <svg className="w-6 h-6 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      )
    },
    {
      title: 'Servidor de Eventos (Webhook)',
      desc: 'Disparo assíncrono de requisições HTTP POST com payloads JSON contendo todos os detalhes e metadados.',
      tag: 'DEV // WEBHOOK API',
      icon: (
        <svg className="w-6 h-6 stroke-zionsCyan" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative w-full bg-transparent py-24 select-text">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              CENTRAL DE NOTIFICAÇÕES
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans">
            Alertas visuais e sonoros <span className="text-zionsCyan">em tempo real</span>.
          </h2>
          <p className="text-slate-400 font-sans font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Quando o Heimdall detecta um evento crítico, o aviso chega instantaneamente a todos os canais configurados.
          </p>
        </div>

        {/* ALERTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alerts.map((item) => (
            <div 
              key={item.title}
              className="group relative flex flex-col p-6 bg-zionsBlue/80 border border-zionsCyan/15 hover:border-zionsCyan/50 hover:shadow-cyan-glow transition-all duration-300 min-h-[220px] justify-between cursor-pointer"
            >
              {/* Tech corners */}
              <CardCorner className="top-0 left-0 border-t border-l" />
              <CardCorner className="top-0 right-0 border-t border-r" />
              <CardCorner className="bottom-0 left-0 border-b border-l" />
              <CardCorner className="bottom-0 right-0 border-b border-r" />

              {/* Icon Container */}
              <div className="flex justify-between items-start mb-4">
                <div className="font-mono text-[9px] text-zionsCyan font-bold tracking-wider">
                  {item.tag}
                </div>
                <div className="w-10 h-10 bg-zionsDark/50 border border-zionsCyan/10 flex items-center justify-center text-zionsCyan group-hover:border-zionsCyan/45 transition-colors duration-300">
                  {item.icon}
                </div>
              </div>

              {/* Title & Description */}
              <div className="flex flex-col gap-2 flex-1 items-start text-left">
                <h3 className="text-white font-mono text-sm font-bold uppercase group-hover:text-zionsCyan transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs font-sans font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="absolute bottom-2 right-4 font-mono text-[6px] text-zionsCyan/20 uppercase tracking-widest pointer-events-none mt-4">
                ALERT_SYS // READY
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

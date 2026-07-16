'use client';

import React from 'react';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

export const ZeusHowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Entre em contato',
      subtitle: 'Acesse nosso formulário ou fale com o time comercial.',
      desc: 'Explique a volumetria de câmeras, os locais a serem monitorados e as necessidades específicas da sua operação.'
    },
    {
      step: '02',
      title: 'Contratação & Personalização',
      subtitle: 'Forneça sua marca para a compilação do app Whitelabel.',
      desc: 'Finalize os termos comerciais e envie o logotipo, cores e diretrizes da sua empresa para customizarmos seu aplicativo.'
    },
    {
      step: '03',
      title: 'Pronto para operar!',
      subtitle: 'Liberação imediata dos servidores.',
      desc: 'Nossa equipe implanta o sistema e entrega suas chaves de acesso. Sua plataforma própria de monitoramento entra no ar.'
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

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-20 max-w-3xl mx-auto">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              JORNADA DO CLIENTE
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans">
            Como funciona a contratação?
          </h2>
          <p className="text-slate-400 font-sans font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            A ativação do Zeus Vision é rápida e simplificada, focada em entregar o seu sistema no menor tempo possível.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative border-l-2 border-zionsCyan/45 ml-4 md:ml-32 py-2 flex flex-col gap-12">
          
          {/* Vertical Glowing Line overlay */}
          <div className="absolute top-0 bottom-0 -left-[2px] w-[2px] bg-gradient-to-b from-zionsCyan via-zionsElectric to-zionsYellow opacity-80" />

          {steps.map((item, index) => (
            <div 
              key={item.step}
              className="relative pl-8 md:pl-12 group transition-all duration-300 select-text"
            >
              {/* Step indicator node */}
              <div className="absolute -left-[17px] top-1.5 flex items-center justify-center w-8 h-8 rounded-none border border-zionsCyan bg-zionsBlue text-zionsCyan font-mono text-xs font-bold transition-all duration-300 group-hover:bg-zionsCyan group-hover:text-zionsDark group-hover:shadow-cyan-glow z-10 select-none">
                {item.step}
              </div>

              {/* Step title label on the left (visible on desktop) */}
              <div className="absolute left-[-150px] top-2 w-28 text-right font-mono text-[10px] text-zionsCyan/60 uppercase tracking-widest hidden md:block select-none">
                ETAPA // {item.step}
              </div>

              {/* Step Content Card */}
              <div className="flex flex-col p-6 bg-zionsBlue/40 border border-zionsCyan/10 hover:border-zionsCyan/35 transition-colors duration-300 relative">
                {/* Tech corner decos */}
                <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-zionsCyan/20 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-zionsCyan/20 pointer-events-none" />

                <span className="font-mono text-[9px] text-zionsCyan font-bold tracking-widest uppercase mb-1">
                  {item.subtitle}
                </span>
                
                <h3 className="text-white font-mono text-base font-bold uppercase mb-3 group-hover:text-zionsCyan transition-colors duration-300">
                  {item.title}
                </h3>
                
                <p className="text-slate-400 text-xs md:text-sm font-sans font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

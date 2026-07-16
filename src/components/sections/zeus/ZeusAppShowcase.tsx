'use client';

import React from 'react';
import Image from 'next/image';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

const TechCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-3.5 h-3.5 border-zionsCyan/35 transition-colors duration-300 group-hover:border-zionsCyan z-20 pointer-events-none ${className}`} />
);

export const ZeusAppShowcase: React.FC = () => {
  return (
    <section className="relative w-full bg-transparent py-24 select-text">
      {/* Background decoration */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.01)} 1px, transparent 1px),
            linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.01)} 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-zionsDark to-transparent pointer-events-none z-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zionsDark to-transparent pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Whitelabel Showcase Banner Card */}
        <div className="group relative bg-zionsBlue/30 border border-zionsCyan/15 p-8 md:p-12 lg:p-16 overflow-hidden">
          {/* Tech corners */}
          <TechCorner className="top-0 left-0 border-t border-l" />
          <TechCorner className="top-0 right-0 border-t border-r" />
          <TechCorner className="bottom-0 left-0 border-b border-l" />
          <TechCorner className="bottom-0 right-0 border-b border-r" />

          {/* Graphical side elements (Precise Tech Lines) */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[1px] h-32 bg-zionsCyan/20 pointer-events-none" />
          <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[1px] h-32 bg-zionsCyan/20 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left side text info */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <span className="px-3 py-1 font-mono text-[9px] font-black tracking-widest bg-zionsYellow text-zionsDark uppercase mb-6 shadow-yellow-glow">
                100% PERSONALIZÁVEL
              </span>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans leading-tight">
                Sua marca, <span className="text-zionsCyan">nossa tecnologia</span>.
              </h2>

              <p className="text-slate-350 font-sans font-light leading-relaxed text-sm sm:text-base mb-8 max-w-2xl">
                O Zeus Vision é uma plataforma completa e totalmente **Whitelabel**. Customize o aplicativo móvel com a sua própria identidade visual, cores e logotipo da sua empresa. Entregue um produto exclusivo para seus clientes e colaboradores com segurança avançada em nuvem.
              </p>

              {/* Leak Tech Buttons for stores */}
              <div className="flex flex-wrap gap-4 w-full sm:w-auto">
                {/* App Store */}
                <a 
                  href="#" 
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center gap-3 px-5 py-3 border border-zionsCyan/30 text-zionsCyan bg-transparent font-mono text-xs uppercase tracking-wider hover:border-zionsCyan hover:bg-zionsCyan/15 transition-all duration-300 select-none cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.69-1.16 1.84-1.01 2.96 1.1.09 2.22-.57 2.94-1.39z"/>
                  </svg>
                  <span>App Store</span>
                </a>

                {/* Google Play */}
                <a 
                  href="#" 
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center gap-3 px-5 py-3 border border-zionsCyan/30 text-zionsCyan bg-transparent font-mono text-xs uppercase tracking-wider hover:border-zionsCyan hover:bg-zionsCyan/15 transition-all duration-300 select-none cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M5.25 3.75a.75.75 0 00-.75.75v15a.75.75 0 001.35.45l11-8a.75.75 0 000-1.1l-11-8a.75.75 0 00-.6-.1zM6 6.3l8.52 6.2L6 18.7V6.3z"/>
                  </svg>
                  <span>Google Play</span>
                </a>
              </div>

            </div>

            {/* Right side phone mockup placeholder */}
            <div className="lg:col-span-5 flex justify-center relative w-full h-[400px] md:h-[460px]">
              <div className="relative w-[240px] h-full bg-zionsDark border border-zionsCyan/10 rounded-sm overflow-hidden group-hover:border-zionsCyan/35 transition-colors duration-300">
                <Image
                  src="/assets/images/zeus-app-mockup.png"
                  alt="Aplicativo Whitelabel Zeus Vision"
                  fill
                  sizes="240px"
                  className="object-cover object-top opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zionsDark/90 via-zionsDark/30 to-transparent z-10 pointer-events-none" />
                
                {/* HUD scanning overlay grid lines */}
                <div 
                  className="absolute inset-0 opacity-5 pointer-events-none z-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, ${THEME.colors.zionsCyan} 1px, transparent 1px),
                      linear-gradient(to bottom, ${THEME.colors.zionsCyan} 1px, transparent 1px)
                    `,
                    backgroundSize: '10px 10px',
                  }}
                />
              </div>

              {/* Decorative HUD bracket around mockup */}
              <div className="absolute -inset-4 border border-zionsCyan/5 pointer-events-none rounded-none max-w-[280px] mx-auto h-[calc(100%+32px)]" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

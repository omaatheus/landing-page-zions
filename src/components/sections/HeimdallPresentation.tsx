'use client';

import React from 'react';
import { THEME } from '@/constants/theme';

import { hexToRgba } from '@/utils/functions';

// Tech components for HUD monitor decoration
const TechCorner = ({ className = '' }: { className?: string }) => (
  <div className={`w-6 h-6 border-zionsCyan/40 absolute z-20 pointer-events-none ${className}`} />
);

export const HeimdallPresentation: React.FC = () => {

  const videoUrl = "https://www.youtube.com/embed/oydSFw2E2j4?si=61xVmgfId7-YdnAC"; // Replace with actual video URL

  return (
    <section className="relative w-full bg-zionsDark py-24 select-text">
      {/* Background elements */}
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

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-center text-center mb-16 max-w-4xl mx-auto">
          {/* Badge Tag */}
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              Plataforma de ANALÍTICOS
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 font-sans leading-tight">
            Conheça o Heimdall: O Cérebro por trás das suas Câmeras
          </h2>
          <p className="text-slate-350 font-sans font-light leading-relaxed text-base sm:text-lg max-w-3xl">
            O Heimdall é a nossa plataforma que unifica seus fluxos de vídeo existentes e aplica modelos de IA complexos de forma silenciosa e ininterrupta. Assista ao vídeo abaixo e veja a central de controle em ação.
          </p>
        </div>

        {/* FUTURISTIC MONITOR FRAME CONTAINER */}
        <div className="max-w-5xl mx-auto relative">
          
          {/* Outer Cyber Panel Frame */}
          <div className="relative border border-zionsBlue bg-zionsBlue/40 p-1.5 md:p-3 shadow-[0_0_40px_rgba(0,240,255,0.12)]">
            
            {/* HUD Corner brackets */}
            <TechCorner className="top-0 left-0 border-t-2 border-l-2 border-zionsCyan" />
            <TechCorner className="top-0 right-0 border-t-2 border-r-2 border-zionsCyan" />
            <TechCorner className="bottom-0 left-0 border-b-2 border-l-2 border-zionsCyan" />
            <TechCorner className="bottom-0 right-0 border-b-2 border-r-2 border-zionsCyan" />

            {/* Video Iframe Viewport */}
            <div className="relative w-full aspect-video bg-zionsDark border border-zionsCyan/10">
              {/* Internal HUD guides */}
              <div className="absolute inset-0 pointer-events-none z-10 border border-zionsCyan/5 opacity-60" />
              {/* Corner crosshairs inside viewport */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-zionsCyan/20 pointer-events-none z-10" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-zionsCyan/20 pointer-events-none z-10" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-zionsCyan/20 pointer-events-none z-10" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-zionsCyan/20 pointer-events-none z-10" />

              {/* YouTube Iframe */}
              {/* TODO: Substituir a URL abaixo pela URL real do YouTube quando disponível */}
              <iframe
                className="w-full h-full relative z-0"
                src={videoUrl}
                title="Heimdall Video Analytics Platform Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

          </div>

          {/* Graphical side elements (Precise Tech Lines) */}
          <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-[1px] h-32 bg-zionsCyan/30 hidden lg:block" />
          <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-[1px] h-32 bg-zionsCyan/30 hidden lg:block" />
          
          {/* Visual glow backdrop (does not use blur-based glassmorphism on panels, just subtle outer shadows) */}
          <div className="absolute -inset-1 border border-zionsCyan/10 pointer-events-none" />

        </div>

      </div>
    </section>
  );
};

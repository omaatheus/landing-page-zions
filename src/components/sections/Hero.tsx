'use client';

import React from 'react';
import { Button } from '../ui/Button';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

// Cybernetic Crosshair decoration for HUD aesthetics
const TechCrosshair = ({ className = '' }: { className?: string }) => (
  <svg 
    className={`w-6 h-6 text-zionsCyan/40 absolute ${className}`} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1"
  >
    <line x1="12" y1="2" x2="12" y2="22" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <circle cx="12" cy="12" r="6" />
  </svg>
);

// Cybernetic Corner Bracket decoration
const TechCorner = ({ className = '' }: { className?: string }) => (
  <div className={`w-8 h-8 border-zionsCyan/30 absolute ${className}`} />
);

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-zionsDark overflow-hidden pt-20">
      
      {/* 1. BACKGROUND VIDEO & FALLBACK GRID */}
      {/* TODO: Place the video asset at /public/assets/videos/hero-bg.mp4 */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-100"
        poster="/assets/images/hero-poster.jpg" // Fallback poster
      >
        <source src="/assets/videos/zions-video.mp4" type="video/mp4" />
      </video>

      {/* Cybernetic Tech Fallback Grid (renders behind text, active whether video loads or not) */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.03)} 1px, transparent 1px),
            linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.03)} 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Radial depth overlay to blend the grid edges and ensure high legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-zionsDark via-zionsDark/75 to-zionsDark/90 z-10 pointer-events-none" />

      {/* 2. HUD / GRAPHICAL OVERLAYS (Precise lines, solid accents, no fuzzy glass) */}
      <div className="absolute inset-x-6 md:inset-x-12 top-28 bottom-12 border border-zionsBlue pointer-events-none z-20 hidden sm:block">
        {/* Corners */}
        <TechCorner className="top-0 left-0 border-t border-l border-zionsCyan/60" />
        <TechCorner className="top-0 right-0 border-t border-r border-zionsCyan/60" />
        <TechCorner className="bottom-0 left-0 border-b border-l border-zionsCyan/60" />
        <TechCorner className="bottom-0 right-0 border-b border-r border-zionsCyan/60" />

        {/* Crosshairs & Scanning status */}
        <TechCrosshair className="top-8 left-8" />
        <TechCrosshair className="bottom-8 right-8" />
      </div>

      {/* 3. HERO CONTENT CONTAINER */}
      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 z-30 relative flex flex-col items-start text-left select-text">
        <div className="max-w-3xl flex flex-col items-start">
          
          {/* Badge Tag */}
          <div className="mb-6 flex items-center gap-3">
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              BEYOND THE CAMERA
            </span>
            <div className="h-[1px] w-12 bg-zionsCyan/40 hidden xs:block" />
            
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 font-sans leading-[1.1]">
            Inteligência Artificial e Visão Computacional para{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-zionsCyan">
              Qualquer Lugar.
            </span>
          </h1>

          {/* Subtitle / Paragraph */}
          <p className="text-base sm:text-lg md:text-xl text-slate-350 leading-relaxed max-w-2xl mb-10 font-sans font-light">
            Ative analíticos em suas câmeras ou NVR/DVRs em minutos, para detectar ameaças e coletar dados em tempo real.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <Button variant="outline" size="lg" onClick={() => window.location.href = '#solucoes'}>
              Explore nossas soluções
            </Button>
            <Button variant="solid" size="lg" onClick={() => window.location.href = '#contato'}>
              Agendar Demonstração
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
};

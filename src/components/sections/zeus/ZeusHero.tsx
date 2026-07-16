'use client';

import React from 'react';
import { Button } from '../../ui/Button';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

const TechCrosshair = ({ className = '' }: { className?: string }) => (
  <svg 
    className={`w-6 h-6 text-zionsCyan/30 absolute ${className}`} 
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

const TechCorner = ({ className = '' }: { className?: string }) => (
  <div className={`w-8 h-8 border-zionsCyan/20 absolute ${className}`} />
);

export const ZeusHero: React.FC = () => {
  const handleContact = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '#contato';
    }
  };

  return (
    <section className="relative w-full min-h-[70vh] flex items-center justify-center bg-transparent overflow-hidden pt-12 pb-20 select-text">
      {/* Cybernetic Tech Fallback Grid */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.02)} 1px, transparent 1px),
            linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.02)} 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Radial depth overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-zionsDark via-zionsDark/75 to-zionsDark/90 z-10 pointer-events-none" />

      {/* HUD Frame Decoration */}
      <div className="absolute inset-x-6 md:inset-x-12 top-24 bottom-6 border border-zionsBlue/40 pointer-events-none z-20 hidden sm:block">
        <TechCorner className="top-0 left-0 border-t border-l border-zionsCyan/50" />
        <TechCorner className="top-0 right-0 border-t border-r border-zionsCyan/50" />
        <TechCorner className="bottom-0 left-0 border-b border-l border-zionsCyan/50" />
        <TechCorner className="bottom-0 right-0 border-b border-r border-zionsCyan/50" />

        <TechCrosshair className="top-8 left-8" />
        <TechCrosshair className="bottom-8 right-8" />
      </div>

      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 z-30 relative flex flex-col items-center text-center select-text">
        <div className="max-w-4xl flex flex-col items-center">
          
          {/* Badge Tag */}
          <div className="mb-6 flex items-center gap-3">
            <div className="h-[1px] w-8 bg-zionsCyan/40 hidden xs:block" />
            <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
              ZEUS VISION // CLOUD PLATFORM
            </span>
            <div className="h-[1px] w-8 bg-zionsCyan/40 hidden xs:block" />
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 font-sans leading-[1.1] max-w-4xl">
            A maior plataforma de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-zionsCyan">
              monitoramento e gravação
            </span>{' '}
            em nuvem.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-350 leading-relaxed max-w-3xl mb-8 font-sans font-light">
            Multiplataforma e versátil. Realize todo o processo de monitoramento onde você estiver.
          </p>

          {/* HUD Badges / Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 font-mono text-[10px]">
            {[
              'Monitoramento em Tempo Real',
              'Alertas de analíticos',
              'Mosaico de câmeras',
              'Gravador em nuvem ou local',
            ].map((tag) => (
              <span 
                key={tag} 
                className="px-3.5 py-1.5 border border-zionsCyan/20 bg-zionsBlue/40 text-zionsCyan font-semibold tracking-wider uppercase flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 bg-zionsCyan rounded-none inline-block" />
                {tag}
              </span>
            ))}
          </div>

          {/* Action Button */}
          <div className="w-full sm:w-auto">
            <Button variant="solid" size="lg" onClick={handleContact}>
              Converse com a nossa equipe
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
};

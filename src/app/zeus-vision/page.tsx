'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ZeusHero } from '@/components/sections/zeus/ZeusHero';
import { ZeusSegments } from '@/components/sections/zeus/ZeusSegments';
import { ZeusAppShowcase } from '@/components/sections/zeus/ZeusAppShowcase';
import { ZeusAppFeatures } from '@/components/sections/zeus/ZeusAppFeatures';
import { ZeusHowItWorks } from '@/components/sections/zeus/ZeusHowItWorks';
import { ZeusHardwareCalculator } from '@/components/sections/ZeusHardwareCalculator';
import { Footer } from '@/components/layout/Footer';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

export default function ZeusVisionPage() {
  return (
    <>
      {/* Floating high-tech Header */}
      <Navbar />

      {/* Main product page container with padding top and global tech grid background */}
      <main className="relative flex flex-col bg-zionsDark min-h-screen pt-28 md:pt-32 overflow-hidden">
        {/* Global Cybernetic Tech Grid background */}
        <div 
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.02)} 1px, transparent 1px),
              linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.02)} 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Hero Banner Section */}
        <ZeusHero />

        {/* Target segments section */}
        <ZeusSegments />

        {/* Whitelabel mobile app showcase */}
        <ZeusAppShowcase />

        {/* App core features details */}
        <ZeusAppFeatures />

        {/* Step-by-step customer onboarding timeline */}
        <ZeusHowItWorks />

        {/* Integration: Zeus Hardware Calculator section */}
        <section className="relative w-full bg-transparent pt-20 border-t border-zionsBlue/30 z-10">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            {/* Header specifically for the Calculator integration inside Zeus Vision page */}
            <div className="flex flex-col items-center text-center mb-6 max-w-3xl mx-auto">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-[1px] w-8 bg-zionsCyan/40" />
                <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
                  CALCULADORA INTEGRADA
                </span>
                <div className="h-[1px] w-8 bg-zionsCyan/40" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
                Dimensione sua Infraestrutura Local
              </h2>
              <p className="text-slate-450 font-sans font-light leading-relaxed text-sm sm:text-base max-w-2xl">
                Para operações híbridas ou implantações locais pesadas, utilize nosso simulador abaixo para estimar o dimensionamento ideal de hardware para o seu servidor local.
              </p>
            </div>
          </div>
          
          {/* Hardware Calculator Core */}
          <ZeusHardwareCalculator />
        </section>
      </main>

      {/* Futuristic footer layout */}
      <Footer />
    </>
  );
}

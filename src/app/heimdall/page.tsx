'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

// Page components
import { HeimdallHero } from '@/components/sections/heimdall/HeimdallHero';
import { HeimdallPresentation } from '@/components/sections/HeimdallPresentation';
import { HeimdallFlow } from '@/components/sections/heimdall/HeimdallFlow';
import { HeimdallEnvironments } from '@/components/sections/heimdall/HeimdallEnvironments';
import { AnalyticsGrid } from '@/components/sections/AnalyticsGrid';
import { HeimdallAlerts } from '@/components/sections/heimdall/HeimdallAlerts';
import { HeimdallAdvantages } from '@/components/sections/HeimdallAdvantages';

export default function HeimdallPage() {
  return (
    <>
      {/* Floating high-tech Header */}
      <Navbar />

      {/* Main container with padding top and global tech grid background */}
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

        {/* 1. HeimdallHero */}
        <HeimdallHero />

        {/* 2. HeimdallPresentation */}
        <HeimdallPresentation />

        {/* 3. HeimdallFlow */}
        <HeimdallFlow />

        {/* 4. HeimdallEnvironments */}
        <HeimdallEnvironments />

        {/* 5. AnalyticsGrid (wrapped with ID for target scrolls) */}
        <div id="analiticos-grid">
          <AnalyticsGrid />
        </div>

        {/* 6. HeimdallAlerts */}
        <HeimdallAlerts />

        {/* 7. HeimdallAdvantages */}
        <HeimdallAdvantages />
      </main>

      {/* Futuristic footer layout */}
      <Footer />
    </>
  );
}

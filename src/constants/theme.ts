/**
 * Zions Vision Theme Constants
 * Defines the core color palette, typography, transitions, and UI configurations.
 */

export const THEME = {
  colors: {
    // Brand Colors
    zionsDark: '#020512',      // Deep space black/blue background
    zionsBlue: '#081229',      // Dark tech navy for panels, grids, and cards
    zionsElectric: '#0066ff',  // Electric blue for primary highlights, glow, active states
    zionsCyan: '#00f0ff',      // Technical cybernetic HUD cyan for scanner frames and accents
    zionsYellow: '#ffd000',    // Attention-grabbing bright yellow for Logo highlight and principal CTAs
    zionsYellowHover: '#ffdf40', // Softer bright yellow for hover state feedback
    zionsGreen: '#00ff66',     // Security active/online green state
    zionsRed: '#ff3b30',       // Warning alert/intrusion red state
    nvidiaGreen: '#76b900',    // Corporate brand color for Nvidia
    hyundaiBlue: '#002c5f',    // Corporate brand color for Hyundai
    lgRuby: '#a50034',         // Corporate brand color for LG

    // Utility Colors
    transparent: 'transparent',
    white: '#ffffff',
    slate: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      650: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
      950: '#020617',
    },
  },
  
  fonts: {
    sans: 'var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif',
    mono: 'var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },

  transitions: {
    fast: 'all 150ms cubic-bezier(0.4, 0, 0.2, 1)',
    default: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  shadows: {
    cyanGlow: '0 0 15px rgba(0, 240, 255, 0.35)',
    yellowGlow: '0 0 15px rgba(255, 208, 0, 0.45)',
    electricGlow: '0 0 20px rgba(0, 102, 255, 0.25)',
  }
};

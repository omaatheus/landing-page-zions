import type { Config } from 'tailwindcss';
import { THEME } from './src/constants/theme';

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        zionsDark: THEME.colors.zionsDark,
        zionsBlue: THEME.colors.zionsBlue,
        zionsElectric: THEME.colors.zionsElectric,
        zionsCyan: THEME.colors.zionsCyan,
        zionsYellow: THEME.colors.zionsYellow,
        zionsYellowHover: THEME.colors.zionsYellowHover,
        zionsGreen: THEME.colors.zionsGreen,
        zionsRed: THEME.colors.zionsRed,
        nvidiaGreen: THEME.colors.nvidiaGreen,
        hyundaiBlue: THEME.colors.hyundaiBlue,
        lgRuby: THEME.colors.lgRuby,
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 20s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        'cyan-glow': `0 0 15px ${THEME.colors.zionsCyan}59`, // 35% opacity hex: 59
        'yellow-glow': `0 0 15px ${THEME.colors.zionsYellow}73`, // 45% opacity hex: 73
        'electric-glow': `0 0 20px ${THEME.colors.zionsElectric}40`, // 25% opacity hex: 40
      }
    },
  },
  plugins: [],
};

export default config;


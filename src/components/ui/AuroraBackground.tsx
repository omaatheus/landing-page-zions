"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Fundo futurista sem grid: manchas de luz (aurora) + linhas curvas em movimento
 * (padrão "background paths" do 21st.dev), nas cores da marca.
 */
export function AuroraBackground({ className, paths = true }: { className?: string; paths?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -left-[10%] -top-[20%] h-[70vh] w-[60vw] animate-aurora rounded-full bg-brand-600/30 blur-[120px]" />
      <div className="absolute -right-[15%] top-[10%] h-[60vh] w-[50vw] animate-aurora rounded-full bg-brand-500/20 blur-[140px] [animation-delay:-6s]" />
      <div className="absolute bottom-[-30%] left-[30%] h-[50vh] w-[50vw] animate-aurora rounded-full bg-navy-700/60 blur-[120px] [animation-delay:-12s]" />
      {paths && <FlowingPaths />}
    </div>
  );
}

function FlowingPaths() {
  const reduce = useReducedMotion();
  const lines = Array.from({ length: 24 }, (_, i) => i);

  return (
    <svg
      className="absolute inset-0 h-full w-full text-brand-400 [mask-image:radial-gradient(ellipse_at_70%_50%,black_20%,transparent_75%)]"
      viewBox="0 0 696 316"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      {lines.map((i) => {
        const o = i * 6;
        const d = `M-${380 - o} -${189 + i * 7}C-${380 - o} -${189 + i * 7} -${312 - o} ${216 - i * 7} ${152 - o} ${343 - i * 7}C${616 - o} ${470 - i * 7} ${684 - o} ${875 - i * 7} ${684 - o} ${875 - i * 7}`;
        return (
          <motion.path
            key={i}
            d={d}
            stroke="currentColor"
            strokeWidth={0.4 + i * 0.03}
            strokeOpacity={0.06 + i * 0.012}
            initial={{ pathLength: 0.3, opacity: 0.5 }}
            animate={
              reduce
                ? undefined
                : { pathLength: 1, opacity: [0.3, 0.6, 0.3], pathOffset: [0, 1, 0] }
            }
            transition={{ duration: 20 + (i % 7) * 2, repeat: Infinity, ease: "linear" }}
          />
        );
      })}
    </svg>
  );
}

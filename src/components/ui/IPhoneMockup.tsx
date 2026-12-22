import React from "react";
import { cn } from "@/lib/utils";

/**
 * Mockup de iPhone em CSS (sem imagem): moldura de titânio, Dynamic Island,
 * barra de status e botões laterais. O conteúdo da tela vem por `children`.
 * Controle o tamanho pela largura (`className="w-[280px]"`); a proporção é fixa.
 */
export function IPhoneMockup({
  children,
  className,
  time = "9:41",
  light = false,
}: {
  children: React.ReactNode;
  className?: string;
  time?: string;
  /** Tela clara (texto da barra de status escuro), para apps de tema claro */
  light?: boolean;
}) {
  return (
    <div className={cn("relative aspect-[9/19.5] w-[280px]", className)}>
      {/* Botões laterais */}
      <span aria-hidden className="absolute -left-[3px] top-[18%] h-[4%] w-[3px] rounded-l-sm bg-zinc-600" />
      <span aria-hidden className="absolute -left-[3px] top-[25%] h-[7.5%] w-[3px] rounded-l-sm bg-zinc-600" />
      <span aria-hidden className="absolute -left-[3px] top-[34%] h-[7.5%] w-[3px] rounded-l-sm bg-zinc-600" />
      <span aria-hidden className="absolute -right-[3px] top-[28%] h-[11%] w-[3px] rounded-r-sm bg-zinc-600" />

      {/* Moldura de titânio */}
      <div className="h-full w-full rounded-[3.1rem] bg-gradient-to-br from-zinc-500 via-zinc-700 to-zinc-800 p-[2px] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.9)]">
        {/* Borda preta */}
        <div className="h-full w-full rounded-[3rem] bg-black p-[9px]">
          {/* Tela */}
          <div
            className={cn(
              "relative flex h-full w-full flex-col overflow-hidden rounded-[2.45rem]",
              light ? "bg-[#f6f5f3] text-zinc-900" : "bg-zinc-950 text-white",
            )}
          >
            {/* Barra de status + Dynamic Island */}
            {/* Grade de 3 colunas: hora e ícones centralizados nas laterais, sem invadir a ilha */}
            <div className="relative grid h-11 shrink-0 grid-cols-[1fr_34%_1fr] items-center px-2 pt-1 text-[11px] font-semibold">
              <span className="justify-self-center tabular-nums">{time}</span>
              <span aria-hidden className="mx-auto mt-[-2px] h-[22px] w-[88%] rounded-full bg-black" />
              <StatusIcons />
            </div>
            <div className="relative min-h-0 flex-1">{children}</div>
            {/* Indicador de início */}
            <div aria-hidden className="flex h-6 shrink-0 items-center justify-center">
              <span className={cn("h-1 w-[35%] rounded-full", light ? "bg-zinc-900/80" : "bg-white/80")} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusIcons() {
  return (
    <span aria-hidden className="flex items-center gap-[3px] justify-self-center [&>svg]:h-auto [&>svg:nth-child(1)]:w-[14px] [&>svg:nth-child(2)]:w-[13px] [&>svg:nth-child(3)]:w-[21px]">
      {/* Sinal */}
      <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
        <rect x="0" y="7" width="3" height="3" rx="0.7" />
        <rect x="4.3" y="5" width="3" height="5" rx="0.7" />
        <rect x="8.6" y="2.5" width="3" height="7.5" rx="0.7" />
        <rect x="12.9" y="0" width="3" height="10" rx="0.7" />
      </svg>
      {/* Wi-Fi */}
      <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
        <path d="M7 2.2c1.9 0 3.6.7 4.9 1.9l1-1A8.3 8.3 0 0 0 7 .8 8.3 8.3 0 0 0 1.1 3.1l1 1A6.9 6.9 0 0 1 7 2.2Zm0 2.8c1.1 0 2.1.4 2.9 1.1l1-1A5.6 5.6 0 0 0 7 3.6c-1.5 0-2.9.6-3.9 1.5l1 1C4.9 5.4 5.9 5 7 5Zm0 2.8c-.4 0-.8.2-1 .4L7 9.2l1-1c-.2-.2-.6-.4-1-.4Z" />
      </svg>
      {/* Bateria */}
      <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
        <rect x="0.5" y="0.5" width="20" height="10" rx="2.6" stroke="currentColor" opacity="0.4" />
        <rect x="2" y="2" width="15" height="7" rx="1.4" fill="currentColor" />
        <path d="M22 3.8v3.4c.7-.3 1.2-1 1.2-1.7s-.5-1.4-1.2-1.7Z" fill="currentColor" opacity="0.5" />
      </svg>
    </span>
  );
}

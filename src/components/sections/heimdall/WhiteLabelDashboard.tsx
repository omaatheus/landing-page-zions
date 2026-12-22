"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  BellRing,
  Building2,
  CalendarDays,
  Car,
  Cctv,
  Cpu,
  LayoutDashboard,
  Lock,
  Plug,
  ScanSearch,
  ScrollText,
  Server,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Painel do Heimdall em White Label: uma janela de navegador com o painel de
 * métricas que troca sozinho de marca (logo, nome, domínio e cores). As
 * amostras de cor abaixo permitem escolher a marca manualmente.
 * Renderizado em tamanho fixo e escalado para caber na largura do container.
 */

type Brand = { name: string; initials?: string; logo?: string; color: string; domain: string };

const BRANDS: Brand[] = [
  { name: "Heimdall", logo: "/assets/images/heimdall.png", color: "#255cff", domain: "heimdall.zionsvision.com" },
  { name: "Sua Marca", initials: "SM", color: "#0f9f6e", domain: "painel.suamarca.com.br" },
  { name: "Sua Empresa", initials: "SE", color: "#ea580c", domain: "monitor.suaempresa.com.br" },
  { name: "Seu Cliente", initials: "SC", color: "#9333ea", domain: "seguranca.seucliente.com.br" },
];

const NAV = [
  { label: "Métricas", icon: LayoutDashboard },
  { label: "Máquinas", icon: Server },
  { label: "Companhias", icon: Building2 },
  { label: "Câmeras", icon: Cctv },
  { label: "Log de analíticos", icon: ScrollText },
  { label: "Busca forense", icon: ScanSearch },
  { label: "LPR", icon: Car },
  { label: "Dispositivos I/O", icon: Cpu },
  { label: "Sistema de alerta", icon: BellRing },
  { label: "Integrações", icon: Plug },
];

// Números ilustrativos
const METRICS: [string, string][] = [
  ["Aglomeração", "128"],
  ["Evasão", "42"],
  ["Intrusão", "317"],
  ["Permanência", "86"],
  ["Inatividade", "23"],
  ["Ausência de EPI", "64"],
  ["Intrusão de veículos", "51"],
  ["Placas reconhecidas", "2.384"],
  ["Detecção de animais", "19"],
  ["Fogo e fumaça", "3"],
  ["Câmeras ativas", "248"],
  ["Câmeras inativas", "6"],
];

const BARS = [38, 52, 44, 61, 48, 70, 57, 66, 74, 59, 81, 68, 77, 90];

const BASE_W = 760;
const BASE_H = 430;
const INTERVAL = 3500;

const tint = (pct: number) => `color-mix(in srgb, var(--wl) ${pct}%, white)`;

export function WhiteLabelDashboard({ className }: { className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { margin: "-20% 0px -20% 0px" });
  const reduce = useReducedMotion();
  const [scale, setScale] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const [manual, setManual] = useState(false);
  const brand = BRANDS[index];

  // Escala o painel para a largura disponível
  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / BASE_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Troca automática de marca enquanto visível (para quando o usuário escolhe uma cor)
  useEffect(() => {
    if (!inView || manual || reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % BRANDS.length), INTERVAL);
    return () => clearInterval(id);
  }, [inView, manual, reduce]);

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div
        ref={frameRef}
        className="relative w-full overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10"
        style={{ aspectRatio: `${BASE_W} / ${BASE_H}` }}
      >
        <div
          aria-hidden
          className={cn(
            "absolute left-0 top-0 origin-top-left bg-white text-zinc-800 transition-opacity duration-300",
            scale === null && "opacity-0",
          )}
          style={
            {
              width: BASE_W,
              height: BASE_H,
              transform: `scale(${scale ?? 1})`,
              "--wl": brand.color,
            } as React.CSSProperties
          }
        >
          <Dashboard brand={brand} reduce={!!reduce} />
        </div>
      </div>

      {/* Seletor de marca */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-400">Cores, logotipo e domínio do seu cliente</p>
        <div className="flex items-center gap-2" role="radiogroup" aria-label="Exemplos de marca">
          {BRANDS.map((b, i) => (
            <button
              key={b.name}
              type="button"
              role="radio"
              aria-checked={i === index}
              aria-label={b.name}
              title={b.name}
              onClick={() => {
                setIndex(i);
                setManual(true);
              }}
              className={cn(
                "size-7 rounded-full ring-2 ring-offset-2 ring-offset-navy-900 transition-all focus-visible:outline-none focus-visible:ring-white",
                i === index ? "scale-110 ring-white/80" : "ring-transparent hover:ring-white/30",
              )}
              style={{ backgroundColor: b.color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function BrandMark({ brand, size = 28 }: { brand: Brand; size?: number }) {
  if (brand.logo) {
    return <Image src={brand.logo} alt="" width={size} height={size} style={{ width: size, height: size }} />;
  }
  return (
    <span
      className="grid shrink-0 place-items-center rounded-lg text-[11px] font-bold text-white"
      style={{ width: size, height: size, backgroundColor: brand.color }}
    >
      {brand.initials}
    </span>
  );
}

function Dashboard({ brand, reduce }: { brand: Brand; reduce: boolean }) {
  const swap = {
    initial: reduce ? false : ({ opacity: 0, y: 6 } as const),
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
    transition: { duration: 0.25 },
  };

  return (
    <div className="flex h-full flex-col text-[11px]">
      {/* Barra do navegador */}
      <div className="flex h-8 shrink-0 items-center gap-3 border-b border-zinc-200 bg-zinc-100 px-3">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex h-5 w-72 items-center justify-center gap-1.5 rounded-md bg-white text-[10px] text-zinc-500">
          <Lock className="size-2.5" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={brand.domain} {...swap}>
              {brand.domain}/metricas
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="w-[42px]" />
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Menu lateral */}
        <aside
          className="flex w-[160px] shrink-0 flex-col gap-0.5 px-2.5 py-3 transition-colors duration-500"
          style={{ backgroundColor: tint(6) }}
        >
          <div className="mb-3 flex h-8 items-center gap-2 px-1.5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={brand.name} {...swap} className="flex items-center gap-2">
                <BrandMark brand={brand} />
                <span className="text-[13px] font-bold tracking-tight text-zinc-900">{brand.name}</span>
              </motion.span>
            </AnimatePresence>
          </div>
          {NAV.map(({ label, icon: Icon }, i) => (
            <span
              key={label}
              className={cn(
                "flex h-[26px] items-center gap-2 rounded-md px-2 transition-colors duration-500",
                i === 0 ? "font-semibold text-white" : "text-zinc-600",
              )}
              style={i === 0 ? { backgroundColor: "var(--wl)" } : undefined}
            >
              <Icon className="size-3.5 shrink-0" />
              <span className="truncate">{label}</span>
            </span>
          ))}
        </aside>

        {/* Conteúdo */}
        <main className="flex min-w-0 flex-1 flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-bold tracking-tight text-zinc-900">Métricas</span>
            <span className="flex items-center gap-1.5 rounded-md border border-zinc-200 px-2 py-1 text-[10px] text-zinc-500">
              <CalendarDays className="size-3" />
              Últimos 30 dias
            </span>
          </div>

          {/* Total */}
          <div
            className="flex h-[86px] items-end justify-between rounded-xl px-4 py-3 text-white transition-colors duration-500"
            style={{ backgroundColor: "var(--wl)" }}
          >
            <span className="flex flex-col">
              <span className="text-[10px] opacity-80">Total de eventos</span>
              <span className="text-[26px] font-bold leading-none tracking-tight tabular-nums">3.381</span>
            </span>
            <span className="flex h-full items-end gap-1">
              {BARS.map((h, i) => (
                <span key={i} className="w-2.5 rounded-sm bg-white/35" style={{ height: `${h}%` }} />
              ))}
            </span>
          </div>

          {/* Analíticos */}
          <div className="grid flex-1 grid-cols-4 gap-2">
            {METRICS.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col justify-between rounded-lg px-2.5 py-2 transition-colors duration-500"
                style={{ backgroundColor: tint(9) }}
              >
                <span className="truncate text-[10px] text-zinc-500">{label}</span>
                <span className="text-[16px] font-bold leading-none tabular-nums text-zinc-900">{value}</span>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

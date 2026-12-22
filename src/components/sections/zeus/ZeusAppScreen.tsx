"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { History, LayoutGrid, Pause, Play, UserRound, Video } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Tela do app whitelabel do Zeus Vision dentro do mockup de iPhone.
 * Mostra apenas o que o app faz: vídeo ao vivo e gravações.
 * Alterna sozinha entre as abas; um toque do visitante assume o controle.
 */

const CAMERAS = [
  { name: "Entrada", image: "/assets/images/expertise-images/condominio768x468.webp" },
  { name: "Showroom", image: "/assets/images/expertise-images/varejo-carros-768x486.jpg" },
  { name: "Pátio", image: "/assets/images/expertise-images/industria-1-768x486.webp" },
  { name: "Escritório", image: "/assets/images/expertise-images/monitoramento-1-768x486.webp" },
];

const CLIPS = [
  { cam: 1, time: "Hoje, 14:32 – 14:47", duration: "15 min" },
  { cam: 0, time: "Hoje, 09:05 – 09:40", duration: "35 min" },
  { cam: 2, time: "Ontem, 22:10 – 23:00", duration: "50 min" },
];

// Trechos gravados na linha do tempo de 24h (início e fim em %)
const SEGMENTS = [
  [0, 18],
  [24, 41],
  [46, 70],
  [74, 100],
];

type View = "live" | "recordings";

export function ZeusAppScreen() {
  const [view, setView] = useState<View>("live");
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setInterval(() => setView((v) => (v === "live" ? "recordings" : "live")), 5000);
    return () => clearInterval(t);
  }, [auto, reduce]);

  const choose = (v: View) => {
    setAuto(false);
    setView(v);
  };

  return (
    <div className="flex h-full flex-col text-[11px]">
      {/* Cabeçalho com a marca do cliente */}
      <div className="flex items-center justify-between px-4 pb-3 pt-1">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-700 text-[10px] font-bold">
            SM
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[12px] font-semibold">Sua Marca</span>
            <span className="text-[9px] text-zinc-400">Residencial Jardins</span>
          </span>
        </div>
        <span className="grid size-7 place-items-center rounded-full bg-white/10">
          <UserRound className="size-3.5 text-zinc-300" />
        </span>
      </div>

      {/* Abas */}
      <div className="mx-4 mb-3 grid grid-cols-2 rounded-xl bg-white/[0.07] p-0.5" role="tablist" aria-label="Telas do app">
        {(
          [
            ["live", "Ao vivo"],
            ["recordings", "Gravações"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={view === key}
            onClick={() => choose(key)}
            className="relative cursor-pointer rounded-[10px] py-1.5 text-[11px] font-medium"
          >
            {view === key && (
              <motion.span
                layoutId="zeus-tab"
                className="absolute inset-0 rounded-[10px] bg-white/15"
                transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
              />
            )}
            <span className={cn("relative", view === key ? "text-white" : "text-zinc-400")}>{label}</span>
          </button>
        ))}
      </div>

      {/* Conteúdo */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {view === "live" ? (
            <motion.div
              key="live"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col gap-2.5 px-4"
            >
              <div className="flex items-center justify-between text-[10px] text-zinc-400">
                <span>4 de 12 câmeras</span>
                <span className="flex items-center gap-1">
                  <LayoutGrid className="size-3" /> Mosaico 2×2
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {CAMERAS.map((cam) => (
                  <div key={cam.name} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-zinc-900">
                    <Image src={cam.image} alt="" fill sizes="130px" className="object-cover" />
                    <span className="absolute left-1 top-1 flex items-center gap-1 rounded-full bg-black/60 px-1.5 py-[1px] text-[8px] font-medium backdrop-blur">
                      <span className="size-1 rounded-full bg-red-500" /> Ao vivo
                    </span>
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-1.5 pb-1 pt-3 text-[9px] font-medium">
                      {cam.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-auto mb-2 rounded-xl bg-white/[0.06] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Entrada</span>
                  <span className="tabular-nums text-zinc-400">1080p · 30 fps</span>
                </div>
                <p className="mt-0.5 text-[9px] text-zinc-400">Toque em uma câmera para ver em tela cheia</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="recordings"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col gap-2.5 px-4"
            >
              {/* Player */}
              <div className="relative aspect-video overflow-hidden rounded-lg bg-zinc-900">
                <Image src={CAMERAS[1].image} alt="" fill sizes="240px" className="object-cover" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-8 place-items-center rounded-full bg-black/50 backdrop-blur">
                    <Pause className="size-3.5 fill-white" />
                  </span>
                </span>
                <span className="absolute bottom-1 left-1.5 rounded bg-black/60 px-1 text-[9px] tabular-nums">
                  Showroom · 14:38:12
                </span>
              </div>

              {/* Datas */}
              <div className="flex gap-1.5">
                {["Hoje", "Ontem", "20 dez"].map((d, i) => (
                  <span
                    key={d}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px]",
                      i === 0 ? "bg-brand-500 font-medium text-white" : "bg-white/[0.07] text-zinc-300",
                    )}
                  >
                    {d}
                  </span>
                ))}
              </div>

              {/* Linha do tempo de 24h */}
              <div>
                <div className="relative h-6 overflow-hidden rounded-md bg-white/[0.06]">
                  {SEGMENTS.map(([a, b]) => (
                    <span
                      key={a}
                      className="absolute inset-y-1 rounded-sm bg-brand-500/60"
                      style={{ left: `${a}%`, width: `${b - a}%` }}
                    />
                  ))}
                  <motion.span
                    className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_6px_rgb(255_255_255/0.8)]"
                    initial={{ left: "58%" }}
                    animate={reduce ? undefined : { left: ["58%", "64%"] }}
                    transition={{ duration: 5, ease: "linear" }}
                  />
                </div>
                <div className="mt-1 flex justify-between text-[8px] tabular-nums text-zinc-500">
                  <span>00h</span>
                  <span>06h</span>
                  <span>12h</span>
                  <span>18h</span>
                  <span>24h</span>
                </div>
              </div>

              {/* Gravações recentes */}
              <ul className="flex flex-col gap-1.5">
                {CLIPS.map((clip) => (
                  <li key={clip.time} className="flex items-center gap-2 rounded-lg bg-white/[0.05] p-1.5">
                    <span className="relative h-7 w-11 shrink-0 overflow-hidden rounded">
                      <Image src={CAMERAS[clip.cam].image} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col leading-tight">
                      <span className="text-[10px] font-medium">{CAMERAS[clip.cam].name}</span>
                      <span className="truncate text-[9px] text-zinc-400">{clip.time}</span>
                    </span>
                    <Play className="size-3 shrink-0 fill-zinc-300 text-zinc-300" />
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Barra de navegação */}
      <nav aria-hidden className="grid shrink-0 grid-cols-4 border-t border-white/[0.06] px-2 pt-2">
        {[
          { icon: Video, label: "Ao vivo", on: view === "live" },
          { icon: History, label: "Gravações", on: view === "recordings" },
          { icon: LayoutGrid, label: "Câmeras", on: false },
          { icon: UserRound, label: "Perfil", on: false },
        ].map(({ icon: Icon, label, on }) => (
          <span
            key={label}
            className={cn(
              "flex flex-col items-center gap-0.5 text-[9px] transition-colors",
              on ? "text-brand-400" : "text-zinc-500",
            )}
          >
            <Icon className="size-4" />
            {label}
          </span>
        ))}
      </nav>
    </div>
  );
}

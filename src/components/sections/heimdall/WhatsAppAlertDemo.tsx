"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Camera, ChevronLeft, Mic, Plus, TriangleAlert, Users } from "lucide-react";
import { IPhoneMockup } from "@/components/ui/IPhoneMockup";

/**
 * Demonstração das notificações do Heimdall no WhatsApp: o grupo de alerta
 * recebe, em sequência, mensagens com a foto do evento, data/hora e câmera.
 * Formato espelhado das mensagens reais do Heimdall.
 */

type AlertEvent = { image: string; camera: string; analytic: string; message: string };

const EVENTS: AlertEvent[] = [
  {
    image: "/assets/images/events/evento-intrusao-1.jpg",
    camera: "PORTARIA LATERAL 02",
    analytic: "Intrusão",
    message: "Pessoas em perímetro não autorizado!",
  },
  {
    image: "/assets/images/events/evento-intrusao-2.jpg",
    camera: "PÁTIO INTERNO 01",
    analytic: "Intrusão",
    message: "Pessoas em perímetro não autorizado!",
  },
];

type Shown = AlertEvent & { id: number; stamp: string; hour: string };

const pad = (n: number) => String(n).padStart(2, "0");

function stampFor(offsetSeconds: number) {
  const d = new Date(Date.now() - offsetSeconds * 1000);
  return {
    stamp: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`,
    hour: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  };
}

export function WhatsAppAlertDemo({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Shown[]>([]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(() => !cancelled && fn(), ms));
    let id = 0;

    // Mensagens montadas só no cliente (data/hora atuais), evitando divergência com o HTML do servidor
    const push = (ev: AlertEvent) => {
      const t = stampFor(0);
      setMessages((m) => [...m.slice(-2), { ...ev, id: id++, ...t }]);
    };

    if (reduce) {
      at(0, () => EVENTS.forEach(push));
      return () => {
        cancelled = true;
        timers.forEach(clearTimeout);
      };
    }

    const cycle = (start: number) => {
      at(start, () => {
        setMessages([]);
        setTyping(true);
      });
      at(start + 1300, () => {
        setTyping(false);
        push(EVENTS[0]);
      });
      at(start + 4200, () => setTyping(true));
      at(start + 5400, () => {
        setTyping(false);
        push(EVENTS[1]);
      });
      at(start + 10500, () => cycle(0));
    };
    cycle(400);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce]);

  return (
    <div ref={ref} className={className}>
      <IPhoneMockup light className="w-[240px] lg:w-[262px]">
        <div className="flex h-full flex-col text-[11px]">
          {/* Cabeçalho do grupo */}
          <div className="flex items-center gap-2 border-b border-black/5 bg-[#f6f5f3] px-2.5 pb-2">
            <ChevronLeft className="size-4 text-[#007aff]" />
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-red-600 text-white">
              <TriangleAlert className="size-3.5" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col leading-tight">
              <span className="truncate text-[11px] font-semibold">[IA] Alerta · Residencial Jardins</span>
              <span className="truncate text-[9px] text-zinc-500">
                {typing ? "Inteligência Artificial está digitando…" : "4 online"}
              </span>
            </span>
            <Users className="size-4 text-[#007aff]" />
          </div>

          {/* Conversa */}
          <div className="relative flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden bg-[#efeae2] px-2.5 py-2">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="w-[88%] shrink-0 rounded-lg rounded-tl-none bg-white p-1 shadow-[0_1px_0.5px_rgb(0_0_0/0.13)]"
                >
                  <p className="px-1 pb-0.5 pt-0.5 text-[10px] font-semibold text-[#d6336c]">Inteligência Artificial</p>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                    <Image src={m.image} alt="" fill sizes="200px" className="object-cover" />
                  </div>
                  <div className="px-1 pb-0.5 pt-1 text-[10px] leading-snug text-zinc-900">
                    <p className="tabular-nums">{m.stamp}</p>
                    <p>
                      {m.analytic} na câmera <strong className="font-semibold">{m.camera}</strong>.
                    </p>
                    <p>{m.message}</p>
                    <p className="text-right text-[8px] text-zinc-400">{m.hour}</p>
                  </div>
                </motion.div>
              ))}
              {typing && (
                <motion.div
                  key="typing"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex w-fit shrink-0 gap-1 rounded-lg rounded-tl-none bg-white px-3 py-2.5 shadow-[0_1px_0.5px_rgb(0_0_0/0.13)]"
                >
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="size-1.5 rounded-full bg-zinc-400"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Barra de mensagem */}
          <div className="flex items-center gap-2 bg-[#f6f5f3] px-2.5 pt-2">
            <Plus className="size-4 text-[#007aff]" />
            <span className="h-6 flex-1 rounded-full border border-black/10 bg-white" />
            <Camera className="size-4 text-[#007aff]" />
            <Mic className="size-4 text-[#007aff]" />
          </div>
        </div>
      </IPhoneMockup>
    </div>
  );
}

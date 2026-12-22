"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import type { AnimationPlaybackControls } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Check,
  Database,
  Headset,
  LayoutDashboard,
  MessageCircle,
  Power,
  Send,
  Siren,
  Webhook,
} from "lucide-react";
import { Section, SectionHeading, Highlight } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Tipos e conteúdo padrão                                             */
/* ------------------------------------------------------------------ */

export type FlowSource = {
  image: string;
  imageAlt: string;
  /** Aviso exibido sobre o vídeo quando a ocorrência é captada */
  occurrence: string;
  caption: string;
};

export type FlowAnalytics = {
  caption: string;
  items: string[];
  /** Índice do analítico que identifica a ocorrência */
  detected: number;
};

export type FlowItem = { icon: LucideIcon; label: string; detail: string };
export type FlowDestination = FlowItem & { status: string };

export type OccurrenceFlowProps = {
  titles?: [string, string, string, string];
  source?: FlowSource;
  analytics?: FlowAnalytics;
  dispatch?: { items: FlowItem[]; caption: string };
  destinations?: FlowDestination[];
  /** Velocidade do pulso em px/s */
  speed?: number;
  className?: string;
};

export const DEFAULT_FLOW: Required<Omit<OccurrenceFlowProps, "className" | "speed">> = {
  titles: ["Aquisição de vídeo", "Heimdall IA", "Despachador de alertas", "Alerta em tempo real"],
  source: {
    image: "/assets/images/modules/analyticIntrusion2.webp",
    imageAlt: "Câmera registrando uma pessoa em área restrita",
    occurrence: "Ocorrência no perímetro norte",
    caption: "Câmeras IP, DVRs, NVRs e VMS que você já tem, como D-Guard.",
  },
  analytics: {
    caption: "Mais de 30 analíticos em tempo real",
    items: ["Radar e LPR", "Intrusão de pessoas", "Inatividade", "Veículos e animais"],
    detected: 1,
  },
  dispatch: {
    caption: "Integração fácil com qualquer sistema.",
    items: [
      { icon: Database, label: "Evento registrado", detail: "Imagem, horário e local" },
      { icon: Webhook, label: "Alerta despachado", detail: "Webhook e API" },
    ],
  },
  destinations: [
    { icon: MessageCircle, label: "WhatsApp", detail: "Mensagem com a imagem do evento", status: "Enviado" },
    { icon: Send, label: "Telegram", detail: "Aviso no grupo da equipe", status: "Enviado" },
    { icon: LayoutDashboard, label: "Dashboard e app", detail: "Alerta no painel web e no celular", status: "Enviado" },
    { icon: Headset, label: "Central de monitoramento", detail: "Moni, Segware e outros", status: "Enviado" },
    { icon: Webhook, label: "Qualquer sistema", detail: "Integração via webhook e API", status: "Enviado" },
    { icon: Power, label: "Sonoff", detail: "Relé aciona luz ou sirene", status: "Acionado" },
    { icon: Siren, label: "Placa controladora", detail: "KHOMP e Commbox: corneta e giroflex", status: "Acionado" },
  ],
};

/* ------------------------------------------------------------------ */
/* Roteiro do pulso                                                    */
/* ------------------------------------------------------------------ */

type Node = { id: string; stage: number; dwell: number };
type Point = { x: number; y: number };
type Trail = { d: string; duration: number };

function buildRoute(analyticsCount: number, detected: number, dispatchCount: number, destCount: number): Node[] {
  const route: Node[] = [
    { id: "stage-0", stage: 0, dwell: 150 },
    { id: "source", stage: 0, dwell: 900 },
    { id: "stage-1", stage: 1, dwell: 150 },
  ];
  // A IA "varre" os analíticos até encontrar o que identifica a ocorrência
  for (let i = 0; i <= Math.min(detected, analyticsCount - 1); i++) {
    route.push({ id: `analytic-${i}`, stage: 1, dwell: i === detected ? 650 : 180 });
  }
  route.push({ id: "stage-2", stage: 2, dwell: 150 });
  for (let i = 0; i < dispatchCount; i++) route.push({ id: `dispatch-${i}`, stage: 2, dwell: 320 });
  route.push({ id: "stage-3", stage: 3, dwell: 150 });
  for (let i = 0; i < destCount; i++) route.push({ id: `dest-${i}`, stage: 3, dwell: 140 });
  return route;
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/* ------------------------------------------------------------------ */
/* Componente principal                                                */
/* ------------------------------------------------------------------ */

/**
 * Animação do caminho de uma ocorrência: vídeo → IA → despachador → canais de alerta.
 * Um pulso de luz percorre o fluxo e toca cada etapa e cada item, que acende ao ser tocado.
 * Reutilizável: todo o conteúdo pode ser trocado por props (padrão em DEFAULT_FLOW).
 */
export function OccurrenceFlow({
  titles = DEFAULT_FLOW.titles,
  source = DEFAULT_FLOW.source,
  analytics = DEFAULT_FLOW.analytics,
  dispatch = DEFAULT_FLOW.dispatch,
  destinations = DEFAULT_FLOW.destinations,
  speed = 900,
  className,
}: OccurrenceFlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const anchors = useRef(new Map<string, HTMLElement>());
  const inView = useInView(containerRef, { margin: "-25% 0px -25% 0px" });
  const reduce = useReducedMotion();

  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [current, setCurrent] = useState<string | null>(null);
  const [trails, setTrails] = useState<Trail[]>([]);
  const [width, setWidth] = useState(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dotOpacity = useMotionValue(0);

  const route = React.useMemo(
    () => buildRoute(analytics.items.length, analytics.detected, dispatch.items.length, destinations.length),
    [analytics.items.length, analytics.detected, dispatch.items.length, destinations.length],
  );

  /** Registra o elemento que o pulso deve tocar */
  const anchor = useCallback(
    (id: string) => (el: HTMLElement | null) => {
      if (el) anchors.current.set(id, el);
      else anchors.current.delete(id);
    },
    [],
  );

  /** Centro do âncora + limites do card da etapa, relativos ao container */
  const measure = useCallback((id: string) => {
    const el = anchors.current.get(id);
    const root = containerRef.current;
    if (!el || !root) return null;
    const r = el.getBoundingClientRect();
    const c = root.getBoundingClientRect();
    const card = el.closest("[data-stage]")?.getBoundingClientRect() ?? r;
    return {
      p: { x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height / 2 },
      card: { left: card.left - c.left, right: card.right - c.left, top: card.top - c.top, bottom: card.bottom - c.top },
    };
  }, []);

  // Reinicia o roteiro só quando a LARGURA muda (resize, quebra de colunas).
  // Mudanças de altura (ex.: status que quebra linha) não reiniciam a animação.
  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const ro = new ResizeObserver(() => setWidth(root.offsetWidth));
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    // Com movimento reduzido não há pulso: tudo aparece aceso (ver `on` abaixo)
    if (reduce) return;
    if (!inView || width === 0) return;

    const signal = { cancelled: false };
    let controls: AnimationPlaybackControls[] = [];

    const run = async () => {
      while (!signal.cancelled) {
        // Reinício do ciclo
        setTouched(new Set());
        setTrails([]);
        setCurrent(null);
        const first = measure(route[0].id);
        if (!first) return;
        x.set(first.p.x);
        y.set(first.p.y);
        controls = [animate(dotOpacity, 1, { duration: 0.3 })];
        await sleep(350);

        let prev = first;
        for (const node of route) {
          if (signal.cancelled) return;
          const next = measure(node.id);
          if (!next) continue;

          // Caminho: reto dentro do card; com "cotovelo" no espaço entre cards
          const pts: Point[] = [prev.p];
          const sameCard = prev.card.left === next.card.left && prev.card.top === next.card.top;
          if (!sameCard) {
            if (next.card.left >= prev.card.right - 1) {
              const midX = (prev.card.right + next.card.left) / 2;
              pts.push({ x: midX, y: prev.p.y }, { x: midX, y: next.p.y });
            } else {
              const midY = (prev.card.bottom + next.card.top) / 2;
              pts.push({ x: prev.p.x, y: midY }, { x: next.p.x, y: midY });
            }
          } else if (Math.abs(prev.p.x - next.p.x) > 2 && Math.abs(prev.p.y - next.p.y) > 2) {
            pts.push({ x: prev.p.x, y: next.p.y });
          }
          pts.push(next.p);

          const lengths = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
          const total = lengths.reduce((a, b) => a + b, 0);
          if (total > 1) {
            const duration = Math.min(1.1, Math.max(0.18, total / speed));
            let acc = 0;
            const times = [0, ...lengths.map((l) => (acc += l) / total)];
            const d = `M ${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")}`;
            setTrails((t) => [...t, { d, duration }]);
            controls = [
              animate(x, pts.map((p) => p.x), { duration, times, ease: "linear" }),
              animate(y, pts.map((p) => p.y), { duration, times, ease: "linear" }),
            ];
            await Promise.all(controls);
            if (signal.cancelled) return;
          }

          setCurrent(node.id);
          setTouched((s) => new Set(s).add(node.id));
          await sleep(node.dwell);
          prev = next;
        }

        // Pausa com tudo aceso e recomeça
        await sleep(2200);
        controls = [animate(dotOpacity, 0, { duration: 0.4 })];
        await sleep(500);
      }
    };

    run();
    return () => {
      signal.cancelled = true;
      controls.forEach((c) => c.stop());
    };
  }, [inView, reduce, width, route, measure, speed, x, y, dotOpacity]);

  const on = (id: string) => !!reduce || touched.has(id);
  const currentStage = route.find((n) => n.id === current)?.stage ?? -1;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {/* Rastro do pulso (abaixo dos cards translúcidos) */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      >
        {trails.map((t, i) => (
          <motion.path
            key={`${width}-${i}-${t.d}`}
            d={t.d}
            fill="none"
            stroke="rgb(95 135 255 / 0.55)"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: t.duration, ease: "linear" }}
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col gap-10 xl:grid xl:max-w-none xl:grid-cols-[1fr_1fr_1fr_1.3fr] xl:gap-10">
        {/* 1. Origem */}
        <Stage index={0} title={titles[0]} anchor={anchor} active={on("stage-0")} focus={currentStage === 0}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-950 ring-1 ring-white/10">
            <Image src={source.image} alt={source.imageAlt} fill sizes="(min-width: 1280px) 18vw, 90vw" className="object-cover" />
            <div
              className={cn(
                "absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-xl bg-navy-950 px-3 py-2 text-xs font-medium text-white transition-all duration-500",
                on("source") ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              <span ref={anchor("source")} className="relative flex size-2 shrink-0">
                {on("source") && (
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-400 opacity-60" />
                )}
                <span className="relative inline-flex size-2 rounded-full bg-red-400" />
              </span>
              {source.occurrence}
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">{source.caption}</p>
        </Stage>

        {/* 2. IA */}
        <Stage index={1} title={titles[1]} anchor={anchor} active={on("stage-1")} focus={currentStage === 1}>
          <div className="flex items-center gap-3">
            <Image src="/assets/images/heimdall.png" alt="" width={40} height={40} className="size-10" />
            <p className="text-sm leading-snug text-slate-400">{analytics.caption}</p>
          </div>
          <ul className="flex flex-col gap-2">
            {analytics.items.map((name, i) => {
              const id = `analytic-${i}`;
              const hit = i === analytics.detected && on(id);
              const scanning = current === id && !hit;
              return (
                <li
                  key={name}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all duration-300",
                    // Fundos opacos: o rastro passa por baixo dos itens, não por cima do texto
                    hit
                      ? "bg-[#0c2766] text-white ring-1 ring-brand-400/50"
                      : scanning
                        ? "bg-navy-800 text-slate-200"
                        : "bg-navy-900 text-slate-400",
                  )}
                >
                  <Dot refCb={anchor(id)} lit={on(id)} strong={hit} />
                  <span className="flex-1">{name}</span>
                  {hit && <Check className="size-4 text-brand-300" />}
                </li>
              );
            })}
          </ul>
        </Stage>

        {/* 3. Despacho */}
        <Stage index={2} title={titles[2]} anchor={anchor} active={on("stage-2")} focus={currentStage === 2}>
          <div className="flex flex-col gap-2">
            {dispatch.items.map(({ icon: Icon, label, detail }, i) => {
              const id = `dispatch-${i}`;
              return (
                <div
                  key={label}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-300",
                    on(id) ? "bg-[#0b2460] ring-1 ring-brand-400/40" : "bg-navy-900",
                  )}
                >
                  <span
                    ref={anchor(id)}
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-lg transition-colors duration-300",
                      on(id) ? "bg-brand-500 text-white" : "bg-navy-800 text-slate-400",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-white">{label}</span>
                    <span className="text-xs text-slate-400">{detail}</span>
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-sm leading-relaxed text-slate-400">{dispatch.caption}</p>
        </Stage>

        {/* 4. Destinos */}
        <Stage index={3} title={titles[3]} anchor={anchor} active={on("stage-3")} focus={currentStage === 3}>
          <ul className="flex flex-col gap-1.5">
            {destinations.map(({ icon: Icon, label, detail, status }, i) => {
              const id = `dest-${i}`;
              const lit = on(id);
              return (
                <li
                  key={label}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors duration-300",
                    lit ? "bg-brand-500/10" : "bg-transparent",
                  )}
                >
                  <span
                    ref={anchor(id)}
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-300",
                      lit ? "bg-[#123189] text-brand-200 ring-1 ring-brand-400/40" : "bg-navy-850 text-slate-500",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-sm font-medium text-white xl:truncate">{label}</span>
                    <span className="text-xs text-slate-400 xl:truncate">{detail}</span>
                  </span>
                  <span className="shrink-0 text-right text-xs xl:w-20">
                    {lit ? (
                      <motion.span
                        initial={reduce ? false : { opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-1 font-medium text-emerald-300"
                      >
                        <Check className="size-3.5" />
                        {status}
                      </motion.span>
                    ) : (
                      <span className="text-slate-600">Aguardando</span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </Stage>
      </div>

      {/* Pulso */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 -ml-[5px] -mt-[5px] size-2.5 rounded-full bg-white shadow-[0_0_0_3px_rgb(37_92_255/0.45),0_0_18px_6px_rgb(95_135_255/0.75)]"
        style={{ x, y, opacity: dotOpacity }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Peças internas                                                      */
/* ------------------------------------------------------------------ */

function Stage({
  index,
  title,
  anchor,
  active,
  focus,
  children,
}: {
  index: number;
  title: string;
  anchor: (id: string) => (el: HTMLElement | null) => void;
  active: boolean;
  focus: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      data-stage={index}
      className={cn(
        "flex flex-col gap-4 rounded-3xl border bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-5 transition-all duration-500",
        focus ? "border-brand-400/50 shadow-glow" : active ? "border-brand-400/20" : "border-white/[0.08]",
      )}
    >
      <div className="flex items-center gap-3">
        <span
          ref={anchor(`stage-${index}`)}
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums transition-colors duration-300",
            active ? "bg-brand-500 text-white" : "bg-navy-800 text-slate-400",
          )}
        >
          {index + 1}
        </span>
        <h3 className="font-sans text-base font-semibold text-white">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Dot({ refCb, lit, strong }: { refCb: (el: HTMLElement | null) => void; lit: boolean; strong: boolean }) {
  return (
    <span
      ref={refCb}
      className={cn(
        "size-2 shrink-0 rounded-full transition-all duration-300",
        strong ? "bg-brand-300 shadow-[0_0_8px_2px_rgb(95_135_255/0.7)]" : lit ? "bg-brand-400/70" : "bg-white/15",
      )}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Seção pronta para usar em qualquer página                           */
/* ------------------------------------------------------------------ */

export function OccurrenceFlowSection({
  id = "fluxo",
  title,
  description = "Acompanhe o caminho de um evento: a câmera capta, a IA do Heimdall identifica, a API registra e despacha, e o alerta chega a todos os canais ao mesmo tempo, até no acionamento de sirenes.",
  className,
  ...flow
}: OccurrenceFlowProps & { id?: string; title?: React.ReactNode; description?: React.ReactNode }) {
  return (
    <Section id={id} className={className}>
      <Reveal>
        <SectionHeading
          title={
            title ?? (
              <>
                Da ocorrência ao alerta <Highlight>em segundos</Highlight>
              </>
            )
          }
          description={description}
        />
      </Reveal>
      <OccurrenceFlow {...flow} />
    </Section>
  );
}

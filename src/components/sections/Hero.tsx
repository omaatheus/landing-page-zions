"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Cpu, PlugZap, ShieldCheck, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { SITE } from "@/constants/site";

const proofPoints = [
  { icon: Sparkles, label: "Mais de 30 analíticos de IA" },
  { icon: PlugZap, label: "Funciona com suas câmeras atuais" },
  { icon: Cpu, label: "Tecnologia 100% brasileira" },
  { icon: ShieldCheck, label: "Integrado a forças de segurança de diversos estados" },
];

export const Hero: React.FC = () => {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });

  return (
    <section className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-navy-950 pb-16 pt-32">
      {/* Vídeo institucional como textura de fundo, à direita */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/assets/images/hero-poster.png"
        aria-hidden
        className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover opacity-40 [mask-image:linear-gradient(to_right,transparent_10%,black_70%)] lg:w-3/4"
      >
        <source src="/assets/videos/zions-video.mp4" type="video/mp4" />
      </video>

      <AuroraBackground className="-z-10" />

      {/* Transição suave para a próxima seção */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-navy-950" />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="flex max-w-3xl flex-col items-start">
          <motion.h1
            {...fadeUp(0.1)}
            className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Inteligência Artificial e Visão Computacional para{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              qualquer lugar.
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 md:text-xl">
            Ative analíticos em suas câmeras ou NVR/DVRs em minutos, para detectar ameaças e coletar dados em tempo real.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href={SITE.demoUrl} size="lg">
              Agendar demonstração
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#solucoes" variant="outline" size="lg">
              Explorar soluções
            </ButtonLink>
          </motion.div>
        </div>

        <motion.ul
          {...fadeUp(0.45)}
          className="mt-20 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-8 md:grid-cols-4"
        >
          {proofPoints.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm text-slate-300">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
                <Icon className="size-4" />
              </span>
              {label}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

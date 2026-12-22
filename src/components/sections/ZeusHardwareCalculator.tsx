"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CircleAlert,
  Database,
  Gauge,
  HardDrive,
  Network,
  Printer,
  Radio,
  RotateCcw,
  Server,
  ShieldCheck,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { whatsappLink } from "@/constants/site";
import { cn } from "@/lib/utils";

const PLANS = [
  { key: "p1", label: "1 dia de retenção" },
  { key: "p3", label: "3 dias de retenção" },
  { key: "p7", label: "7 dias de retenção" },
  { key: "p15", label: "15 dias de retenção" },
  { key: "p30", label: "30 dias de retenção" },
] as const;

const RECOMMENDATIONS: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Sistema operacional",
    text: "Servidor dedicado com Ubuntu 22.04 ou 24.04 LTS.",
    icon: Server,
  },
  {
    title: "Rede e segurança",
    text: "O Ubuntu Host deve ter um firewall (UFW) restritivo. Apenas a VM de Streaming deve ter exposição direta via Bridge ou Port Forwarding (IP público). Recomenda-se criar uma Virtual Bridge (br0) para a VM de Streaming e uma rede NAT/Internal para comunicação entre K8s e Banco de Dados.",
    icon: ShieldCheck,
  },
  {
    title: "Portas (VM 02)",
    text: "Web (80, 443), Streaming RTMP (1935, 1936), RTSP/Media (8554), STUN/TURN WebRTC (3478).",
    icon: Network,
  },
  {
    title: "Armazenamento (I/O)",
    text: "Para o Kubernetes e o Banco de Dados, usar discos NVMe em RAID 1 para não gargalar a VM principal.",
    icon: HardDrive,
  },
  {
    title: "Performance",
    text: "Manter o CPU Pinning ativado no Hypervisor para evitar latência.",
    icon: Gauge,
  },
];

const cardClass =
  "rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-6 backdrop-blur-sm md:p-8";

type Stat = { label: string; value: React.ReactNode; highlight?: boolean };

function VmCard({
  code,
  name,
  role,
  icon: Icon,
  stats,
  note,
}: {
  code: string;
  name: string;
  role: string;
  icon: LucideIcon;
  stats: Stat[];
  note?: string;
}) {
  return (
    <article className="rounded-2xl bg-white/[0.03] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
            <Icon className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-sm text-brand-300">{code}</p>
            <h4 className="text-lg font-semibold leading-tight">{name}</h4>
          </div>
        </div>
        <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-200">{role}</span>
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-2.5">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-navy-950/60 px-3 py-3 sm:px-4">
            <dt className="text-xs text-slate-400">{stat.label}</dt>
            <dd
              className={cn(
                "mt-1 text-base font-semibold tabular-nums sm:text-lg",
                stat.highlight ? "text-brand-300" : "text-white",
              )}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      {note && <p className="mt-4 text-sm leading-relaxed text-slate-400">{note}</p>}
    </article>
  );
}

export const ZeusHardwareCalculator: React.FC = () => {
  // Scenario Inputs State
  const [camerasInput, setCamerasInput] = useState<string>("500");
  const [pcts, setPcts] = useState({
    p1: 50,
    p3: 25,
    p7: 15,
    p15: 7,
    p30: 3,
  });

  const cameras = parseInt(camerasInput) || 0;
  const isCamerasValid = cameras >= 125;

  const totalPct = pcts.p1 + pcts.p3 + pcts.p7 + pcts.p15 + pcts.p30;
  const isPctValid = totalPct === 100;

  // Helper to round values up to the next even integer
  const roundToNextEven = (val: number): number => {
    const ceil = Math.ceil(val);
    return ceil % 2 === 0 ? ceil : ceil + 1;
  };

  // Sizing Calculations (Base reference = 500 cameras)
  const factor = cameras / 500;

  // VM 01 - K8s VM Sizing
  const v1Cores = roundToNextEven(16 * factor);
  const v1Threads = v1Cores * 2;
  const v1Ram = Math.ceil(64 * factor);

  // VM 02 - Streaming (nginx) Sizing
  const v2Cores = roundToNextEven(8 * factor);
  const v2Threads = v2Cores * 2;
  const v2Ram = Math.ceil(16 * factor);
  const v2Disk = Math.ceil(500 * factor);

  // VM 03 - Database Sizing
  // Base 125, 250 and 500 CPU is locked at 2 Cores / 4 Threads. Scales only if cameras > 500.
  const v3Cores = cameras <= 500 ? 2 : roundToNextEven(2 * factor);
  const v3Threads = v3Cores * 2;
  const v3Ram = Math.ceil(4 * factor);
  const v3Disk = Math.ceil(200 * factor);

  // Storage calculation (Disco do K8s in GB, converted to TB)
  const storageGB = (cameras * 18 * (pcts.p1 * 1 + pcts.p3 * 3 + pcts.p7 * 7 + pcts.p15 * 15 + pcts.p30 * 30)) / 100;
  const storageTB = storageGB / 1024;

  const handleResetToDefault = () => {
    setPcts({
      p1: 50,
      p3: 25,
      p7: 15,
      p15: 7,
      p30: 3,
    });
  };

  // Smart lock slider helper: user cannot adjust value to make total exceed 100%
  const handlePlanChange = (key: keyof typeof pcts, value: number) => {
    const otherSum = Object.entries(pcts).reduce((acc, [k, v]) => (k === key ? acc : acc + v), 0);
    const maxAllowed = 100 - otherSum;
    const clamped = Math.max(0, Math.min(maxAllowed, value));
    setPcts((prev) => ({
      ...prev,
      [key]: clamped,
    }));
  };

  const handleExportProposal = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <section id="calculadora-zeus" className="relative w-full py-24 md:py-32">
      {/* Estilos de impressão: exporta apenas a calculadora */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          header, footer, nav, iframe, .no-print {
            display: none !important;
            visibility: hidden !important;
          }

          main > section:not(#calculadora-zeus) {
            display: none !important;
          }

          #calculadora-zeus {
            background-color: #000725 !important;
            color: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `,
        }}
      />

      {/* Luz de fundo suave */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-40 h-[480px] w-[80%] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[140px] print:hidden"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <SectionHeading
          title="Dimensione sua infraestrutura local"
          description="Para operações híbridas ou implantações locais de grande porte, use o simulador abaixo para estimar o dimensionamento ideal de hardware para o seu servidor local."
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* PARÂMETROS (ocultos na impressão) */}
          <div className={cn(cardClass, "no-print flex flex-col gap-7 lg:col-span-5")}>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Parâmetros do cenário</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Informe a quantidade de câmeras e como elas se distribuem entre os planos de retenção.
              </p>
            </div>

            <Input
              label="Quantidade de câmeras"
              type="number"
              inputMode="numeric"
              min="1"
              value={camerasInput}
              onChange={(e) => setCamerasInput(e.target.value)}
              error={!isCamerasValid ? "A quantidade mínima de câmeras suportada é 125." : undefined}
              helperText="Insira o número total de canais ativos (mínimo 125)."
              leftIcon={<Video className="size-4" aria-hidden />}
              className="tabular-nums"
            />

            <div role="group" aria-labelledby="zeus-retention-label" className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <span id="zeus-retention-label" className="text-sm font-medium text-slate-300">
                  Distribuição de retenção
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums transition-colors",
                    isPctValid ? "bg-emerald-400/10 text-emerald-300" : "bg-red-400/10 text-red-300",
                  )}
                  aria-live="polite"
                >
                  Total: {totalPct}%
                </span>
              </div>

              {/* Barra de soma das porcentagens */}
              <div
                className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
                role="progressbar"
                aria-label="Soma da distribuição de retenção"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.min(totalPct, 100)}
              >
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-300",
                    isPctValid ? "bg-gradient-to-r from-brand-500 to-emerald-400" : "bg-red-400",
                  )}
                  style={{ width: `${Math.min(totalPct, 100)}%` }}
                />
              </div>
              {!isPctValid && (
                <p className="-mt-2 text-sm text-red-300">
                  A soma precisa totalizar 100% para calcular o armazenamento.
                </p>
              )}

              <ul className="flex flex-col gap-5">
                {PLANS.map((plan) => {
                  const planKey = plan.key;
                  const numberId = `zeus-plan-${plan.key}`;
                  return (
                    <li key={plan.key} className="flex flex-col gap-2.5">
                      <label htmlFor={numberId} className="text-sm text-slate-300">
                        {plan.label}
                      </label>
                      <div className="flex items-center gap-4">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={pcts[planKey]}
                          onChange={(e) => handlePlanChange(planKey, parseInt(e.target.value) || 0)}
                          aria-label={`${plan.label} (%)`}
                          className="h-1.5 flex-1 cursor-pointer accent-brand-500"
                        />
                        <div className="relative">
                          <input
                            id={numberId}
                            type="number"
                            inputMode="numeric"
                            min="0"
                            max="100"
                            value={pcts[planKey]}
                            onChange={(e) =>
                              handlePlanChange(planKey, Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))
                            }
                            className="h-10 w-20 rounded-xl border border-white/10 bg-white/[0.04] pl-3 pr-7 text-right text-sm tabular-nums text-white transition-colors hover:border-white/20 focus:border-brand-400 focus:outline-none"
                          />
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                            %
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="flex justify-end">
                <Button variant="ghost" size="sm" onClick={handleResetToDefault}>
                  <RotateCcw className="size-4" aria-hidden />
                  Restaurar padrão
                </Button>
              </div>
            </div>
          </div>

          {/* RESULTADOS (ocupam a página inteira na impressão) */}
          <div className="flex flex-col gap-6 lg:col-span-7 print:col-span-12 print:w-full">
            <div className={cardClass}>
              <div className="mb-6">
                <h3 className="text-xl font-semibold tracking-tight">Topologia de máquinas virtuais (VMs)</h3>
                {isCamerasValid && (
                  <p className="mt-1.5 text-sm text-slate-400">
                    Dimensionamento recomendado para <span className="tabular-nums text-white">{cameras}</span> câmeras.
                  </p>
                )}
              </div>

              {!isCamerasValid ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-red-500/[0.06] px-6 py-12 text-center">
                  <CircleAlert className="size-8 text-red-300" aria-hidden />
                  <p className="text-lg font-semibold text-white">Quantidade de câmeras inválida</p>
                  <p className="max-w-md text-sm leading-relaxed text-slate-400">
                    Insira uma quantidade válida de câmeras (mínimo de 125) no formulário ao lado para calcular o
                    dimensionamento do hardware.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <VmCard
                    code="VM 01"
                    name="K8s Node"
                    role="Armazenamento principal"
                    icon={Server}
                    stats={[
                      { label: "CPU", value: `${v1Cores}C / ${v1Threads}T` },
                      { label: "RAM", value: `${v1Ram} GB` },
                      {
                        label: "Disco (K8s)",
                        value: isPctValid ? (
                          `${storageTB.toFixed(2)} TB`
                        ) : (
                          <span className="text-sm font-normal text-slate-400">Ajuste para 100%</span>
                        ),
                        highlight: isPctValid,
                      },
                    ]}
                    note="Todos os volumes de gravação de imagens e streams dos planos de retenção são anexados a esta VM."
                  />
                  <VmCard
                    code="VM 02"
                    name="Streaming (nginx)"
                    role="Exposição externa"
                    icon={Radio}
                    stats={[
                      { label: "CPU", value: `${v2Cores}C / ${v2Threads}T` },
                      { label: "RAM", value: `${v2Ram} GB` },
                      { label: "Disco", value: `${v2Disk} GB` },
                    ]}
                  />
                  <VmCard
                    code="VM 03"
                    name="Banco de dados"
                    role="Rede interna"
                    icon={Database}
                    stats={[
                      { label: "CPU", value: `${v3Cores}C / ${v3Threads}T` },
                      { label: "RAM", value: `${v3Ram} GB` },
                      { label: "Disco", value: `${v3Disk} GB` },
                    ]}
                  />
                </div>
              )}
            </div>

            <div className={cardClass}>
              <h3 className="mb-6 text-xl font-semibold tracking-tight">Recomendações e topologia</h3>
              <ul className="flex flex-col gap-5">
                {RECOMMENDATIONS.map(({ title, text, icon: Icon }) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <p className="text-sm leading-relaxed text-slate-400">
                      <strong className="block font-semibold text-white">{title}</strong>
                      {text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {isCamerasValid && (
              <div className="no-print flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <ButtonLink
                  href={whatsappLink(
                    `Olá! Usei a calculadora do Zeus Vision para ${cameras} câmeras e gostaria de falar com um especialista sobre a infraestrutura local.`,
                  )}
                  variant="outline"
                  size="md"
                >
                  Falar com um especialista
                  <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
                <Button variant="secondary" size="md" onClick={handleExportProposal}>
                  <Printer className="size-4" aria-hidden />
                  Exportar proposta de infraestrutura
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

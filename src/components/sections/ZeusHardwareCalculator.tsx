'use client';

import React, { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { THEME } from '@/constants/theme';
import { hexToRgba } from '@/utils/functions';

// Technical corner accent for decoration
const TechCorner = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-2.5 h-2.5 border-zionsCyan/20 transition-colors duration-300 group-hover:border-zionsCyan/80 z-20 pointer-events-none ${className}`} />
);

export const ZeusHardwareCalculator: React.FC = () => {
  // Scenario Inputs State
  const [camerasInput, setCamerasInput] = useState<string>('500');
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
    const otherSum = Object.entries(pcts)
      .filter(([k]) => k !== key)
      .reduce((acc, [_, v]) => acc + v, 0);
    const maxAllowed = 100 - otherSum;
    const clamped = Math.max(0, Math.min(maxAllowed, value));
    setPcts((prev) => ({
      ...prev,
      [key]: clamped,
    }));
  };

  const handleExportProposal = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <section id="calculadora-zeus" className="relative w-full bg-transparent py-24 select-text">
      {/* Global CSS Styles for printing */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          /* Hide global layouts, navigation and footers */
          header, footer, nav, iframe, .no-print {
            display: none !important;
            visibility: hidden !important;
          }
          
          /* Hide all other sections in the landing page */
          main > section:not(#calculadora-zeus) {
            display: none !important;
          }

          #calculadora-zeus {
            background-color: #020512 !important;
            color: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
          }

          /* Force browser engines to preserve background color and grid colors */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}} />

      {/* Background Cyber Mesh */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${hexToRgba(THEME.colors.zionsCyan, 0.01)} 1px, transparent 1px),
            linear-gradient(to bottom, ${hexToRgba(THEME.colors.zionsCyan, 0.01)} 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-zionsDark to-transparent pointer-events-none z-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zionsDark to-transparent pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        

        {/* TWO COLUMN INTERACTIVE INTERFACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: PARAMETERS (Hidden on Print) */}
          <div className="lg:col-span-5 flex flex-col gap-6 bg-zionsBlue/30 border border-zionsCyan/10 p-6 md:p-8 relative no-print">
            <TechCorner className="top-0 left-0 border-t border-l" />
            <TechCorner className="top-0 right-0 border-t border-r" />
            <TechCorner className="bottom-0 left-0 border-b border-l" />
            <TechCorner className="bottom-0 right-0 border-b border-r" />

            <div className="border-b border-zionsCyan/10 pb-4 mb-2 flex items-center justify-between">
              <h3 className="font-mono text-sm font-bold tracking-wider text-white uppercase">
                Parâmetros do Cenário
              </h3>
              <div className="font-mono text-[8px] text-zionsCyan/50 uppercase tracking-widest">
                SYS // CALC_PARAMS
              </div>
            </div>

            {/* Camera input using custom Input component */}
            <Input
              label="Quantidade de Câmeras"
              type="number"
              min="1"
              value={camerasInput}
              onChange={(e) => setCamerasInput(e.target.value)}
              error={!isCamerasValid ? 'A quantidade mínima de câmeras suportada é 125.' : undefined}
              helperText="Insira o número total de canais ativos (mínimo 125)."
              className="font-mono"
            />

            {/* Retention Distribution Sliders */}
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400">Distribuição de Retenção</span>
                <span className={`font-bold transition-colors duration-250 ${isPctValid ? 'text-zionsGreen' : 'text-zionsRed'}`}>
                  Soma: {totalPct}%
                </span>
              </div>

              {/* Progress bar representing retention sum */}
              <div className="w-full h-1 bg-zionsDark border border-zionsCyan/5 relative overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${isPctValid ? 'bg-zionsGreen' : 'bg-zionsRed'}`}
                  style={{ width: `${Math.min(totalPct, 100)}%` }}
                />
              </div>

              {/* Plan Sliders */}
              {[
                { key: 'p1', label: '1 Dia de Retenção', defaultPct: 50 },
                { key: 'p3', label: '3 Dias de Retenção', defaultPct: 25 },
                { key: 'p7', label: '7 Dias de Retenção', defaultPct: 15 },
                { key: 'p15', label: '15 Dias de Retenção', defaultPct: 7 },
                { key: 'p30', label: '30 Dias de Retenção', defaultPct: 3 },
              ].map((plan) => {
                const planKey = plan.key as keyof typeof pcts;
                return (
                  <div key={plan.key} className="flex flex-col gap-2 p-3 bg-zionsBlue/60 border border-zionsCyan/5">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-350">{plan.label}</span>
                      <span className="text-zionsCyan font-bold">{pcts[planKey]}%</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={pcts[planKey]}
                        onChange={(e) => handlePlanChange(planKey, parseInt(e.target.value) || 0)}
                        className="flex-1 accent-zionsCyan bg-zionsDark h-1 outline-none cursor-pointer"
                      />
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={pcts[planKey]}
                        onChange={(e) => handlePlanChange(planKey, Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                        className="w-16 bg-zionsDark border border-zionsCyan/20 focus:border-zionsCyan focus:ring-1 focus:ring-zionsCyan/35 text-white font-mono text-xs px-2 py-1 text-center"
                      />
                    </div>
                  </div>
                );
              })}

              <div className="flex justify-end gap-3 mt-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleResetToDefault}
                  className="text-[10px]"
                >
                  Restaurar Padrão
                </Button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: CALCULATION RESULTS & RECOMMENDATIONS (Spans 12cols on print) */}
          <div className="lg:col-span-7 flex flex-col gap-6 print:col-span-12 print:w-full">
            
            {/* VM SPECIFICATIONS */}
            <div className="bg-zionsBlue/30 border border-zionsCyan/10 p-6 md:p-8 relative">
              <TechCorner className="top-0 left-0 border-t border-l" />
              <TechCorner className="top-0 right-0 border-t border-r" />
              <TechCorner className="bottom-0 left-0 border-b border-l" />
              <TechCorner className="bottom-0 right-0 border-b border-r" />

              <div className="border-b border-zionsCyan/10 pb-4 mb-6 flex items-center justify-between">
                <h3 className="font-mono text-sm font-bold tracking-wider text-white uppercase">
                  Topologia de Máquinas Virtuais (VMs)
                </h3>
                <div className="flex items-center gap-1.5 font-mono text-[8px] text-zionsCyan/50 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 bg-zionsGreen rounded-full animate-pulse" />
                  STATUS // COMPUTED
                </div>
              </div>

              {!isCamerasValid ? (
                <div className="flex flex-col items-center justify-center py-10 text-center border border-dashed border-zionsRed/20 bg-zionsRed/5 p-6">
                  <span className="text-zionsRed text-lg font-mono font-bold uppercase mb-2">ERRO DE PARÂMETRO</span>
                  <p className="text-slate-400 text-sm max-w-md">
                    Insira uma quantidade válida de câmeras (mínimo de 125) no formulário ao lado para calcular o dimensionamento do hardware.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  
                  {/* VM 1: Kubernetes VM */}
                  <div className="p-4 bg-zionsBlue/50 border border-zionsCyan/10 hover:border-zionsCyan/30 transition-all duration-300 group relative">
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-zionsCyan/20 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-zionsCyan/20 pointer-events-none" />
                    <div className="flex justify-between items-start gap-4 flex-wrap mb-2">
                      <div>
                        <span className="font-mono text-[9px] text-zionsCyan font-bold tracking-widest uppercase">VM 01 // CORE SYSTEM</span>
                        <h4 className="text-white font-mono text-sm font-bold uppercase">VM 01 - K8s Node</h4>
                      </div>
                      <div className="font-mono text-[10px] text-zionsYellow bg-zionsYellow/5 border border-zionsYellow/20 px-2 py-0.5 font-bold uppercase shadow-yellow-glow">
                        Armazenamento Principal
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">CPU</div>
                        <div className="text-white font-mono text-sm font-black mt-0.5">{v1Cores}C / {v1Threads}T</div>
                      </div>
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">RAM</div>
                        <div className="text-white font-mono text-sm font-black mt-0.5">{v1Ram} GB</div>
                      </div>
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">DISCO (K8s)</div>
                        {isPctValid ? (
                          <div className="text-zionsCyan font-mono text-sm font-black mt-0.5">{storageTB.toFixed(2)} TB</div>
                        ) : (
                          <div className="text-zionsYellow font-mono text-[9px] font-bold mt-1.5 animate-pulse uppercase">
                            [Calculando arranjo de I/O...]
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 font-sans mt-3 font-light leading-relaxed">
                      * Todos os volumes de gravação de imagens e streams dos planos de retenção são anexados a esta VM.
                    </p>
                  </div>

                  {/* VM 2: Streaming VM */}
                  <div className="p-4 bg-zionsBlue/50 border border-zionsCyan/10 hover:border-zionsCyan/30 transition-all duration-300 group relative">
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-zionsCyan/20 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-zionsCyan/20 pointer-events-none" />
                    <div className="flex justify-between items-start gap-4 flex-wrap mb-2">
                      <div>
                        <span className="font-mono text-[9px] text-zionsCyan font-bold tracking-widest uppercase">VM 02 // STREAMING ENG</span>
                        <h4 className="text-white font-mono text-sm font-bold uppercase">VM 02 - Streaming (nginx)</h4>
                      </div>
                      <div className="font-mono text-[10px] text-zionsCyan bg-zionsCyan/5 border border-zionsCyan/20 px-2 py-0.5 font-bold uppercase">
                        Exposição Externa
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">CPU</div>
                        <div className="text-white font-mono text-sm font-black mt-0.5">{v2Cores}C / {v2Threads}T</div>
                      </div>
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">RAM</div>
                        <div className="text-white font-mono text-sm font-black mt-0.5">{v2Ram} GB</div>
                      </div>
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">DISCO</div>
                        <div className="text-white font-mono text-sm font-black mt-0.5">{v2Disk} GB</div>
                      </div>
                    </div>
                  </div>

                  {/* VM 3: Database VM */}
                  <div className="p-4 bg-zionsBlue/50 border border-zionsCyan/10 hover:border-zionsCyan/30 transition-all duration-300 group relative">
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-zionsCyan/20 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-zionsCyan/20 pointer-events-none" />
                    <div className="flex justify-between items-start gap-4 flex-wrap mb-2">
                      <div>
                        <span className="font-mono text-[9px] text-zionsCyan font-bold tracking-widest uppercase">VM 03 // DATABASE NODE</span>
                        <h4 className="text-white font-mono text-sm font-bold uppercase">VM 03 - Banco de Dados</h4>
                      </div>
                      <div className="font-mono text-[10px] text-slate-450 bg-zionsBlue border border-zionsCyan/5 px-2 py-0.5 font-bold uppercase">
                        Rede Interna
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">CPU</div>
                        <div className="text-white font-mono text-sm font-black mt-0.5">{v3Cores}C / {v3Threads}T</div>
                      </div>
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">RAM</div>
                        <div className="text-white font-mono text-sm font-black mt-0.5">{v3Ram} GB</div>
                      </div>
                      <div className="bg-zionsDark/60 p-2.5 border border-zionsCyan/5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase">DISCO</div>
                        <div className="text-white font-mono text-sm font-black mt-0.5">{v3Disk} GB</div>
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* RECOMMENDATIONS & TOPOLOGY INFO */}
            <div className="bg-zionsBlue/30 border border-zionsCyan/10 p-6 md:p-8 relative">
              <TechCorner className="top-0 left-0 border-t border-l" />
              <TechCorner className="top-0 right-0 border-t border-r" />
              <TechCorner className="bottom-0 left-0 border-b border-l" />
              <TechCorner className="bottom-0 right-0 border-b border-r" />

              <div className="border-b border-zionsCyan/10 pb-4 mb-4 flex items-center justify-between">
                <h3 className="font-mono text-sm font-bold tracking-wider text-white uppercase">
                  Recomendações e Topologia
                </h3>
                <div className="font-mono text-[8px] text-zionsCyan/50 uppercase tracking-widest">
                  MANUAL // SPEC_SHEET
                </div>
              </div>

              <div className="flex flex-col gap-4 text-xs font-sans text-slate-400 leading-relaxed font-light">
                
                {/* OS */}
                <div className="flex gap-2">
                  <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 bg-zionsYellow rounded-none" />
                  <div>
                    <strong className="text-white font-mono uppercase tracking-wide text-[10px]">SO: </strong>
                    Servidor dedicado com Ubuntu 22.04 ou 24.04 LTS.
                  </div>
                </div>

                {/* Network & Security */}
                <div className="flex gap-2">
                  <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 bg-zionsYellow rounded-none" />
                  <div>
                    <strong className="text-white font-mono uppercase tracking-wide text-[10px]">Rede e Segurança: </strong>
                    O Ubuntu Host deve ter um firewall (UFW) restritivo. Apenas a VM de Streaming deve ter exposição direta via Bridge ou Port Forwarding (IP Público). Recomenda-se criar uma Virtual Bridge (br0) para a VM de Streaming e uma rede NAT/Internal para comunicação entre K8s e Banco de Dados.
                  </div>
                </div>

                {/* Ports */}
                <div className="flex gap-2">
                  <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 bg-zionsYellow rounded-none" />
                  <div>
                    <strong className="text-white font-mono uppercase tracking-wide text-[10px]">Portas (VM 02): </strong>
                    Web (80, 443), Streaming RTMP (1935, 1936), RTSP/Media (8554), STUN/TURN WebRTC (3478).
                  </div>
                </div>

                {/* IO Storage */}
                <div className="flex gap-2">
                  <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 bg-zionsYellow rounded-none" />
                  <div>
                    <strong className="text-white font-mono uppercase tracking-wide text-[10px]">Armazenamento (I/O): </strong>
                    Para o Kubernetes e o Banco de Dados, usar discos NVMe em RAID 1 para não gargalar a VM principal.
                  </div>
                </div>

                {/* Performance */}
                <div className="flex gap-2">
                  <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 bg-zionsYellow rounded-none" />
                  <div>
                    <strong className="text-white font-mono uppercase tracking-wide text-[10px]">Performance: </strong>
                    Manter o CPU Pinning ativado no Hypervisor para evitar latência.
                  </div>
                </div>

              </div>
            </div>

            {/* EXPORT PROPOSAL BUTTON (Hidden on Print) */}
            {isCamerasValid && (
              <div className="flex justify-end mt-2 no-print">
                <Button 
                  variant="solid" 
                  size="md" 
                  onClick={handleExportProposal}
                  className="w-full sm:w-auto"
                >
                  Exportar Proposta de Infraestrutura
                </Button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

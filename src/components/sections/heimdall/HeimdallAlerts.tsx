import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Check, Globe, LayoutDashboard, MessageCircle, ShieldAlert, ShieldCheck, Siren, Webhook } from "lucide-react";
import { Section, SectionHeading, Highlight } from "@/components/ui/Section";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";

type Channel = { icon: LucideIcon; title: string; desc: string };

const CHANNELS: Channel[] = [
  {
    icon: LayoutDashboard,
    title: "Dashboard operacional",
    desc: "Painel completo em tempo real para controle de câmeras, gravação e disparo instantâneo de alertas.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp e Telegram",
    desc: "Chatbots inteligentes que enviam capturas, clipes de vídeo e relatórios analíticos em segundos.",
  },
  {
    icon: Globe,
    title: "Plataforma web",
    desc: "Gerenciamento descentralizado, relatórios de auditoria e configuração de alertas em nuvem.",
  },
  {
    icon: Siren,
    title: "Dispositivos I/O e relés",
    desc: "Integração física e automatizada com sirenes, refletores, portões, cancelas e relés industriais.",
  },
  {
    icon: ShieldCheck,
    title: "Integração Moni e Gear",
    desc: "Comunicação nativa e direta com softwares de monitoramento e centrais de alarme homologadas.",
  },
  {
    icon: Webhook,
    title: "Servidor de eventos (webhook)",
    desc: "Envio de requisições HTTP POST com payload JSON contendo todos os detalhes e metadados do evento.",
  },
];

const DELIVERED_TO = ["Dashboard", "WhatsApp", "Moni", "Sirene"];

/** Exemplo ilustrativo de um alerta como ele chega ao operador. */
function AlertPreview() {
  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-[10%] rounded-full bg-brand-500/25 blur-[90px]" />

      <figure
        aria-label="Exemplo de alerta do Heimdall"
        className="relative rounded-3xl border border-white/[0.08] bg-navy-900/80 p-3 shadow-glow backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 px-3 pb-4 pt-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/25">
            <ShieldAlert className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-white">Intrusão de pessoas</p>
            <p className="text-sm text-slate-400">Perímetro norte · agora</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-slate-100">
          <Image
            src="/assets/images/modules/analyticIntrusion2.webp"
            alt="Pessoa identificada pela IA dentro de uma área monitorada"
            width={846}
            height={471}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="h-auto w-full"
          />
        </div>

        <figcaption className="px-3 pb-2 pt-5">
          <p className="text-sm text-slate-400">Alerta enviado para</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {DELIVERED_TO.map((channel) => (
              <li
                key={channel}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-3 py-1 text-sm text-slate-200"
              >
                <Check className="size-3.5 text-brand-300" aria-hidden />
                {channel}
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </div>
  );
}

export function HeimdallAlerts() {
  return (
    <Section id="alertas">
      <Reveal>
        <SectionHeading
          title={
            <>
              Alertas visuais e sonoros <Highlight>em tempo real</Highlight>.
            </>
          }
          description="Quando o Heimdall detecta um evento crítico, o aviso chega instantaneamente a todos os canais configurados."
        />
      </Reveal>

      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="mx-auto w-full max-w-lg lg:col-span-5">
          <AlertPreview />
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {CHANNELS.map(({ icon: Icon, title, desc }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.05} className="h-full">
                <GlowCard className="flex h-full flex-col p-6">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
                </GlowCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

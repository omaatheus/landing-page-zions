import React from "react";
import { ArrowRight, MonitorSmartphone, Palette, Smartphone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { IPhoneMockup } from "@/components/ui/IPhoneMockup";
import { ZeusAppScreen } from "./ZeusAppScreen";
import { whatsappLink } from "@/constants/site";

const PLATFORMS = [
  { label: "iOS e Android", icon: Smartphone },
  { label: "Painel web", icon: MonitorSmartphone },
  { label: "Cores e logotipo próprios", icon: Palette },
];

export const ZeusAppShowcase: React.FC = () => {
  return (
    <Section id="whitelabel">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-navy-800/70 via-navy-900/60 to-navy-950 px-6 py-12 sm:px-10 md:px-14 lg:py-16">
          {/* Luzes da marca */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 top-1/2 -z-10 size-[520px] -translate-y-1/2 rounded-full bg-brand-500/25 blur-[120px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-32 -top-32 -z-10 size-[380px] rounded-full bg-brand-700/20 blur-[120px]"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col items-start lg:col-span-7">
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
                Sua marca, <Highlight>nossa tecnologia</Highlight>.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                O Zeus Vision é uma plataforma completa e totalmente{" "}
                <strong className="font-semibold text-white">whitelabel</strong>. Customize o aplicativo móvel com a
                identidade visual, as cores e o logotipo da sua empresa. Seus clientes assistem às câmeras ao vivo e
                acessam as gravações direto pelo celular, com segurança avançada em nuvem.
              </p>

              <ul className="mt-8 flex flex-wrap gap-2.5">
                {PLATFORMS.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm text-slate-200"
                  >
                    <Icon className="size-4 text-brand-300" aria-hidden />
                    {label}
                  </li>
                ))}
              </ul>

              <ButtonLink
                href={whatsappLink(
                  "Olá! Gostaria de conhecer o aplicativo whitelabel do Zeus Vision com a minha marca.",
                )}
                variant="secondary"
                size="lg"
                className="mt-10 w-full sm:w-auto"
              >
                Quero o app com a minha marca
                <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
              </ButtonLink>
            </div>

            <div className="relative flex justify-center lg:col-span-5">
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 -z-10 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/30 blur-[90px]"
              />
              <figure aria-label="Exemplo de app whitelabel do Zeus Vision: câmeras ao vivo e gravações">
                <IPhoneMockup className="w-[270px] sm:w-[290px]">
                  <ZeusAppScreen />
                </IPhoneMockup>
              </figure>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

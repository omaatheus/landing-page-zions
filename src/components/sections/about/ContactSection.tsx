import React from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight, Section } from "@/components/ui/Section";
import { SITE, whatsappLink } from "@/constants/site";

const ADDRESS_QUERY = "Rua Miguel Pascoal, 104 - Vila João Jorge, Campinas - SP";
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&z=16&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_QUERY)}`;

// No celular os botões ocupam a largura toda e podem quebrar linha
const MOBILE_BTN = "w-full sm:w-auto max-sm:h-auto max-sm:whitespace-normal max-sm:py-3.5 max-sm:text-center";

const DETAILS: { icon: LucideIcon; label: string; value: string; href: string }[] = [
  { icon: Phone, label: "Telefone e WhatsApp", value: SITE.contact.phone, href: SITE.contact.phoneHref },
  { icon: Mail, label: "E-mail", value: SITE.contact.email, href: `mailto:${SITE.contact.email}` },
  { icon: MapPin, label: "Endereço", value: SITE.contact.address, href: MAPS_LINK },
];

/**
 * Contato: texto e ações à esquerda, mapa do Google à direita
 * (padrão "contact with map" do 21st.dev, adaptado ao tema escuro).
 */
export function ContactSection() {
  return (
    <Section id="contato">
      <Reveal>
        <div className="relative isolate grid overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-navy-900 lg:grid-cols-[1fr_1.1fr]">
          {/* Brilho de fundo */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 -z-10 size-96 rounded-full bg-brand-600/20 blur-[120px]"
          />

          {/* Texto e ações */}
          <div className="flex flex-col gap-8 p-6 sm:p-10 lg:p-14">
            <div className="flex flex-col gap-5">
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
                Tire suas dúvidas, <Highlight>encontre soluções</Highlight>
              </h2>
              <p className="text-base leading-relaxed text-slate-400 md:text-lg">
                Acreditamos fortemente na tecnologia, mas nada substitui um atendimento próximo. Fale com o nosso time
                para encontrar a solução ideal, virar parceiro ou fazer parte da equipe.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink()} variant="primary" size="lg" className={MOBILE_BTN}>
                Converse com um especialista
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href={`mailto:${SITE.contact.email}`} variant="outline" size="lg" className={MOBILE_BTN}>
                <Mail className="size-4" aria-hidden />
                Envie um e-mail
              </ButtonLink>
            </div>

            <ul className="mt-auto flex flex-col gap-5 pt-2">
              {DETAILS.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20 transition-colors group-hover:bg-brand-500/20">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm text-slate-400">{label}</span>
                      <span className="font-medium text-white transition-colors group-hover:text-brand-300">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mapa */}
          <div className="relative min-h-[22rem] p-3 lg:min-h-full lg:pl-0">
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] bg-navy-800">
              <iframe
                title="Mapa com o endereço da Zions Vision em Campinas/SP"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                // Mapa em tom escuro para acompanhar o site; sobe 150px para esconder o card do Google no topo
                className="absolute inset-x-0 -top-[150px] h-[calc(100%+150px)] w-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.6)_brightness(0.95)]"
              />
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-navy-950/80 p-4 backdrop-blur-md transition-colors hover:border-brand-400/40 sm:right-auto"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-white">Zions Vision · Campinas/SP</span>
                  <span className="inline-flex items-center gap-1 text-sm text-brand-300">
                    Abrir no Google Maps
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

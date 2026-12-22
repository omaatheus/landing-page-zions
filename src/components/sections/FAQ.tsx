import React from "react";
import { MessageCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SITE, whatsappLink } from "@/constants/site";

const linkClass = "text-brand-300 underline decoration-brand-400/40 underline-offset-4 hover:text-brand-200";

const faqs: AccordionItem[] = [
  {
    question: "Quem pode ser parceiro da Zions Vision?",
    answer:
      "Temos um programa de parceria para integradores que querem oferecer soluções com inteligência artificial aos seus clientes. Se você tem uma empresa de segurança eletrônica, uma central de monitoramento ou atua em projetos de segurança pública colaborativa, a Zions é a parceira ideal para impulsionar o seu negócio.",
  },
  {
    question: "Quais são os custos da parceria?",
    answer:
      "Oferecemos planos de parceria flexíveis e personalizados, que se adaptam às suas necessidades e ao tamanho da sua empresa. Fale com nossa equipe comercial para receber uma proposta.",
  },
  {
    question: "Como integro os alertas da Zions ao meu sistema de monitoramento?",
    answer: (
      <div className="flex flex-col gap-3">
        <p>
          Os alertas gerados pelas nossas análises de IA podem ser enviados ao seu sistema via webhook, com documentação
          completa de APIs (REST/JSON).
        </p>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-brand-400">
          <li>
            <strong className="font-medium text-slate-200">Integração pronta</strong> com os principais softwares de
            monitoramento, como Moni, GEAR, D-Guard e VMS.
          </li>
          <li>
            <strong className="font-medium text-slate-200">Sistemas customizados:</strong> nossa equipe técnica auxilia
            na adaptação.
          </li>
          <li>
            <strong className="font-medium text-slate-200">Suporte especializado</strong> pelo e-mail{" "}
            <a className={linkClass} href={`mailto:${SITE.contact.email}`}>
              {SITE.contact.email}
            </a>
            .
          </li>
        </ul>
      </div>
    ),
  },
  {
    question: "Como a Zions pode me ajudar a gerar receita recorrente?",
    answer:
      "Com a Zions Vision, você migra para um modelo de receita recorrente, com margens maiores e potencial de crescimento, oferecendo licenças de software por câmera e por analítico (como Radar de Velocidade e Pânico Gestual), além de suporte técnico especializado para os seus clientes.",
  },
  {
    question: "Quais câmeras e dispositivos são compatíveis com o Heimdall?",
    answer: (
      <p>
        O Heimdall é compatível com câmeras IP, DVRs, NVRs e VMS que utilizam os protocolos RTSP e RTMP e o codec H.264,
        de fabricantes como Hikvision, Intelbras, Panasonic e Bosch, entre outros. Para confirmar a compatibilidade do
        seu equipamento, escreva para{" "}
        <a className={linkClass} href={`mailto:${SITE.contact.email}`}>
          {SITE.contact.email}
        </a>
        .
      </p>
    ),
  },
  {
    question: "Preciso mudar minha infraestrutura para usar os analíticos?",
    answer:
      "Na maioria dos casos, não. O Heimdall se integra aos equipamentos de câmera que você já tem, o que simplifica a implantação e reduz custos.",
  },
  {
    question: "As soluções da Zions Vision estão em conformidade com a LGPD?",
    answer:
      "Sim. Nossas soluções seguem a Lei Geral de Proteção de Dados: coleta e processamento com base legal válida, transparência sobre o uso das câmeras e a finalidade dos dados, medidas técnicas robustas (criptografia e controle de acesso) e garantia dos direitos dos titulares (acesso, correção e exclusão).",
  },
  {
    question: "A Zions Vision tem tecnologia própria de reconhecimento facial?",
    answer:
      "Sim. Nosso reconhecimento facial é 100% próprio: os modelos são desenvolvidos e treinados pela equipe da Zions Vision, sem depender de serviços de IA de terceiros.",
  },
  {
    question: "O Heimdall colabora com a segurança pública?",
    answer:
      "Sim. Nosso reconhecimento facial e nossa leitura de placas (LPR) enviam os eventos direto ao Muralha Paulista, programa de segurança pública do Governo de São Paulo, e também compartilhamos o vídeo ao vivo das câmeras com o programa. Assim, as câmeras dos nossos clientes ajudam as forças de segurança a identificar pessoas e veículos de interesse com mais rapidez.",
  },
  {
    question: "Posso associar cornetas e alarmes luminosos aos analíticos?",
    answer:
      "Sim. A plataforma conecta dispositivos de I/O, como cornetas, giroflex e holofotes, diretamente aos analíticos configurados, via Ethernet/HTTP com placas homologadas (KHOMP, Sonoff e Commbox). O acionamento é automático sempre que um evento é detectado, como intrusão, aglomeração ou excesso de velocidade, e a configuração é feita em poucos passos na interface.",
  },
];

export const FAQ: React.FC = () => {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="flex flex-col items-start gap-6 lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
            Tire suas dúvidas
          </h2>
          <p className="text-lg leading-relaxed text-slate-400">
            Saiba como a Zions pode ir além para a sua operação. Não encontrou o que procurava? Fale com a gente.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink("Olá! Tenho uma dúvida sobre as soluções da Zions Vision.")} variant="outline">
              <MessageCircle className="size-4" />
              Falar no WhatsApp
            </ButtonLink>
            <ButtonLink href={`mailto:${SITE.contact.email}`} variant="ghost">
              {SITE.contact.email}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </Section>
  );
};

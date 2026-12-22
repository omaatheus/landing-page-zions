import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Factory,
  GraduationCap,
  Headset,
  House,
  Landmark,
  Store,
  Tractor,
  Zap,
} from "lucide-react";

/**
 * Verticais de atuação da Zions Vision. Fonte única para a página
 * /areas-de-atuacao e para a seção de áreas da home.
 *
 * - `featured`: aparece em destaque (bloco grande) e na home, se tiver `image`.
 * - `logos`: no lugar da foto, mostra logos de integrações (ex.: segurança pública).
 */
export type SolutionName = "Heimdall" | "Zeus Vision";

export type Vertical = {
  id: string;
  name: string;
  /** Rótulo curto usado no card da home */
  tag: string;
  icon: LucideIcon;
  summary: string;
  /** Como ajudamos (3 itens) */
  benefits: string[];
  analytics: string[];
  solutions: SolutionName[];
  featured?: boolean;
  image?: string;
  logos?: { src: string; alt: string; width: number; height: number; displayHeight: number }[];
};

export const SOLUTION_HREF: Record<SolutionName, string> = {
  Heimdall: "/heimdall",
  "Zeus Vision": "/zeus-vision",
};

export const VERTICALS: Vertical[] = [
  {
    id: "centrais-de-monitoramento",
    name: "Centrais de monitoramento",
    tag: "Segurança eletrônica",
    icon: Headset,
    summary:
      "Para empresas de segurança eletrônica que querem atender mais clientes com a mesma equipe e oferecer um serviço de maior valor.",
    benefits: [
      "Eventos verificados pela IA chegam direto ao Moni e ao Segware, sem retrabalho do operador.",
      "Menos falsos alarmes e mais clientes atendidos pela mesma equipe.",
      "Plataforma e aplicativo com a sua marca para gerar receita recorrente.",
    ],
    analytics: ["Intrusão", "Mudança de cena", "Câmera inativa", "Permanência"],
    solutions: ["Heimdall", "Zeus Vision"],
    featured: true,
    image: "/assets/images/expertise-images/monitoramento-1-768x486.webp",
  },
  {
    id: "condominios",
    name: "Condomínios",
    tag: "Residencial",
    icon: House,
    summary: "Proteção do perímetro e das áreas comuns, com mais tranquilidade para moradores, síndicos e portaria.",
    benefits: [
      "Alertas de intrusão em muros e áreas de lazer fora do horário, com a foto do evento no WhatsApp.",
      "Leitura de placas e reconhecimento facial para agilizar e registrar os acessos na portaria.",
      "Aplicativo com a sua marca para os moradores verem as câmeras ao vivo e as gravações.",
    ],
    analytics: ["Intrusão", "Leitura de placas", "Reconhecimento facial", "Permanência"],
    solutions: ["Heimdall", "Zeus Vision"],
    featured: true,
    image: "/assets/images/expertise-images/condominio768x468.webp",
  },
  {
    id: "industria-e-logistica",
    name: "Indústria e logística",
    tag: "Indústria 4.0",
    icon: Factory,
    summary: "Segurança patrimonial e segurança do trabalho na mesma plataforma, do pátio à linha de produção.",
    benefits: [
      "Detecção de ausência de EPI em áreas de risco, com acionamento automático de sirenes.",
      "Proteção de pátios, galpões e cercas contra a entrada de pessoas, veículos e animais.",
      "Controle de docas e de veículos com leitura de placas e alertas de congestionamento.",
    ],
    analytics: ["Detecção de EPI", "Intrusão", "Detecção de animais", "Leitura de placas", "Congestionamento"],
    solutions: ["Heimdall", "Zeus Vision"],
    featured: true,
    image: "/assets/images/expertise-images/industria-1-768x486.webp",
  },
  {
    id: "varejo-e-concessionarias",
    name: "Varejo e concessionárias",
    tag: "Comércio",
    icon: Store,
    summary: "Lojas, redes e concessionárias protegidas 24 horas, com a gestão de todas as unidades em um só lugar.",
    benefits: [
      "Alertas de intrusão fora do horário comercial, antes do prejuízo acontecer.",
      "Monitoramento de aglomeração e permanência em áreas sensíveis da loja e do pátio.",
      "Todas as unidades em um único painel, com gravação em nuvem 24/7.",
    ],
    analytics: ["Intrusão", "Aglomeração", "Permanência", "Detecção de veículo"],
    solutions: ["Heimdall", "Zeus Vision"],
    featured: true,
    image: "/assets/images/expertise-images/varejo-carros-768x486.jpg",
  },
  {
    id: "educacao",
    name: "Escolas e universidades",
    tag: "Educação",
    icon: GraduationCap,
    summary: "Um ambiente mais seguro para alunos, professores e famílias, dentro do campus e no entorno.",
    benefits: [
      "Detecção de invasão em muros e áreas restritas, principalmente fora do horário de aula.",
      "Controle de acesso de alunos e colaboradores com reconhecimento facial.",
      "Alertas de aglomeração em entradas, saídas e pátios.",
    ],
    analytics: ["Intrusão", "Reconhecimento facial", "Aglomeração", "Mudança de cena"],
    solutions: ["Heimdall", "Zeus Vision"],
    featured: true,
    image: "/assets/images/expertise-images/escola_futurista-768x486.webp",
  },
  {
    id: "seguranca-publica",
    name: "Cidades e segurança pública",
    tag: "Setor público",
    icon: Landmark,
    summary: "Câmeras públicas e privadas trabalhando juntas para ajudar as forças de segurança a agir mais rápido.",
    benefits: [
      "Reconhecimento facial e leitura de placas com eventos enviados direto ao Muralha Paulista.",
      "Vídeo ao vivo das câmeras compartilhado com o programa.",
      "Integração com o Smart Sampa e monitoramento de vias com alertas de congestionamento e radar.",
    ],
    analytics: ["Reconhecimento facial", "Leitura de placas", "Congestionamento", "Integração com radar"],
    solutions: ["Heimdall"],
    featured: true,
    logos: [
      {
        src: "/assets/images/integrations/muralha-paulista.png",
        alt: "Muralha Paulista",
        width: 480,
        height: 120,
        displayHeight: 60,
      },
      {
        src: "/assets/images/integrations/smart-sampa.png",
        alt: "Smart Sampa",
        width: 398,
        height: 128,
        displayHeight: 68,
      },
    ],
  },
  {
    id: "edificios-corporativos",
    name: "Edifícios corporativos",
    tag: "Corporativo",
    icon: Building2,
    summary:
      "Controle de acesso com reconhecimento facial, cercas virtuais em áreas restritas e aplicativo para os locatários acompanharem suas câmeras.",
    benefits: [],
    analytics: ["Reconhecimento facial", "Intrusão", "Aglomeração"],
    solutions: ["Heimdall", "Zeus Vision"],
  },
  {
    id: "infraestrutura-critica",
    name: "Infraestrutura crítica",
    tag: "Energia e telecom",
    icon: Zap,
    summary:
      "Subestações, torres de telecomunicação e estações de saneamento protegidas contra invasão e vandalismo, mesmo em locais remotos.",
    benefits: [],
    analytics: ["Intrusão", "Mudança de cena", "Detecção de animais"],
    solutions: ["Heimdall", "Zeus Vision"],
  },
  {
    id: "agronegocio",
    name: "Agronegócio",
    tag: "Campo",
    icon: Tractor,
    summary:
      "Proteção de fazendas, silos e maquinário, com detecção de pessoas, veículos e animais em grandes perímetros.",
    benefits: [],
    analytics: ["Intrusão", "Detecção de veículo", "Detecção de animais"],
    solutions: ["Heimdall", "Zeus Vision"],
  },
];

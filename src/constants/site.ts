/**
 * Informações institucionais centralizadas.
 * Fonte: zionsvision.com (contato, redes e canais de venda).
 */

const WHATSAPP_NUMBER = "5519920102721";

export const whatsappLink = (
  message = "Olá! Gostaria de agendar uma demonstração das soluções da Zions Vision.",
) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const SITE = {
  name: "Zions Vision",
  tagline: "Beyond the camera",
  description:
    "Estamos no caminho para uma segurança mais conectada, com o uso de Inteligência Artificial exclusiva e avançada.",
  demoUrl: whatsappLink(),
  contact: {
    phone: "+55 (19) 92010-2721",
    phoneHref: "tel:+5519920102721",
    email: "zions@zionstech.com",
    address: "R. Miguel Pascoal, 104 · Vila João Jorge, Campinas/SP",
  },
  /** Atendimento comercial do botão flutuante de WhatsApp */
  salesContact: {
    name: "Gustavo Lima",
    role: "Head Comercial · Zions Vision",
    photo: "/assets/images/team/gustavo-lima-avatar.webp",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/zionsvision",
    instagram: "https://www.instagram.com/zions.vision",
    youtube: "https://www.youtube.com/@zionsvision",
  },
} as const;

export type Solution = {
  name: string;
  description: string;
  href?: string;
  soon?: boolean;
};

export const SOLUTIONS: Solution[] = [
  { name: "Heimdall", description: "Plataforma de analíticos de vídeo com IA.", href: "/heimdall" },
  { name: "Zeus Vision", description: "Gravação de vídeo em nuvem ou local.", href: "/zeus-vision" },
  { name: "Toque Toque", description: "Interfone inteligente.", soon: true },
];

export const NAV_LINKS = [
  { label: "Áreas de atuação", href: "/areas-de-atuacao" },
  { label: "Sobre a Zions", href: "/sobre-a-zions" },
  { label: "Parcerias", href: "/#parceria" },
  { label: "FAQ", href: "/#faq" },
];

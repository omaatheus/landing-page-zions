interface ExpertiseItem {
  id: string;
  category: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export const ExpertiseItems: ExpertiseItem[] = [
    {
      id: 'privada',
      category: 'Condomínios',
      title: 'Segurança Privada',
      description: 'Proteção perimetral avançada, controle de portarias virtuais e monitoramento inteligente de acessos residenciais.',
      imageUrl: '/assets/images/expertise-images/condominio768x468.webp',
    },
    {
      id: 'corporativa',
      category: 'Varejo',
      title: 'Segurança Corporativa',
      description: 'Análise de comportamento de clientes, prevenção de perdas em prateleiras e controle de fluxo operacional.',
      imageUrl: '/assets/images/expertise-images/varejo-carros-768x486.jpg',
    },
    {
      id: 'geral',
      category: 'Central de Operações',
      title: 'Segurança Geral',
      description: 'Centralização de múltiplos feeds analógicos e digitais legados em um painel unificado de tomada de decisão.',
      imageUrl: '/assets/images/expertise-images/monitoramento-1-768x486.webp',
    },
    {
      id: 'industria',
      category: 'Manufatura & Logística',
      title: 'Indústria 4.0',
      description: 'Monitoramento automatizado de linhas de produção, conformidade de EPIs e alertas de zonas de perigo de máquinas.',
      imageUrl: '/assets/images/expertise-images/industria-1-768x486.webp',
    },
    {
      id: 'escola',
      category: 'Educação',
      title: 'Escolas & Universidades',
      description: 'Vigilância de perímetros estudantis, controle automático de acessos e detecção precoce de invasores ou brigas.',
      imageUrl: '/assets/images/expertise-images/escola_futurista-768x486.webp',
    },
  ];
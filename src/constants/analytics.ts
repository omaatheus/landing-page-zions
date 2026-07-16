interface AnalyticItem {
  id: string;
  title: string;
  description: string;
}

export const analytics: AnalyticItem[] = [
    {
      id: 'intrusao',
      title: 'Intrusão',
      description: 'Detecção em tempo real de pessoas ou veículos invadindo áreas restritas com perímetros virtuais configuráveis.',
    },
    {
      id: 'aglomeracao',
      title: 'Aglomeração',
      description: 'Identificação de agrupamentos anômalos de pessoas acima do limite definido, ideal para controle de fluxo e segurança.',
      
    },
    {
      id: 'evasao',
      title: 'Evasão',
      description: 'Monitoramento de permanência prolongada (ociosidade) ou passagem não autorizada por barreiras físicas unidirecionais.',
      
    },
    {
      id: 'facial',
      title: 'Reconhecimento Facial',
      description: 'Identificação e validação de faces com alta precisão e análise de dados para controle de acesso seguro.',
      
    },
    {
      id: 'veiculos',
      title: 'Detecção de Veículo',
      description: 'Identificação e contagem automatizada de carros, motos e caminhões, registrando fluxos de tráfego estruturados.',
     
    },
    {
      id: 'congestionamento',
      title: 'Congestionamento',
      description: 'Análise de lentidão em vias urbanas ou pátios logísticos, gerando alarmes de retenção de fluxo automotivo.',
    },
    {
      id: 'lpr',
      title: 'LPR (Leitura de Placas)',
      description: 'Reconhecimento óptico de caracteres (OCR) de placas veiculares, integrado para automação de acessos e segurança.',
     
    },
    {
      id: 'radar',
      title: 'Integração Radar',
      description: 'Fusão de dados com sensores de radar para medição precisa de velocidade e telemetria de alvos.',
     
    },
    {
      id: 'epi',
      title: 'Detecção de EPI',
      description: 'Garantia de conformidade em ambientes industriais, detectando o uso obrigatório de capacetes, coletes e botas.',
     
    },
    {
      id: 'animais',
      title: 'Detecção de Animais',
      description: 'Detecção de invasão animal em perímetros protegidos, mitigando acidentes industriais e danos patrimoniais.',
     
    },
    {
      id: 'mudanca-cena',
      title: 'Mudança de Cena',
      description: 'Identificação imediata de vandalismo físico ou manipulação da câmera, como desfoque, obstrução ou giro forçado.',
    },
  ];
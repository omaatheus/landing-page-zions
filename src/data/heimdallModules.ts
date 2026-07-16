

export interface HeimdallModule {
  id: string;
  title: string;
  description: string;
  status: 'ativo' | 'inativo';
  imageUrl?: string;
}

export const heimdallModules: HeimdallModule[] = [
  {
    id: 'reconhecimento-facial',
    title: 'Reconhecimento Facial',
    description: 'Processamento de biometria facial de alta fidelidade para fins de controle de acessos ou alertas instantâneos.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticFacialRecognition.webp'
  },
  {
    id: 'lpr',
    title: 'LPR (Leitura de Placas)',
    description: 'Reconhecimento óptico de caracteres (OCR) de placas veiculares.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticLPR.webp'
  },
  {
    id: 'intrusao',
    title: 'Intrusão',
    description: 'Detecção de presença não autorizada de invasores (humanos ou veículos) em zonas com perímetros desenhados.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticIntrusion2.webp'
  },
  {
    id: 'detecção-veiculo',
    title: 'Detecção de Veículo',
    description: 'Identificação e contagem automática de carros, motos, ônibus e caminhões em áreas delimitadas.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticVehicleDetection2.webp'
  },
  {
    id: 'ausencia-epi',
    title: 'Ausência de EPI',
    description: 'Alerta imediato e disparo de sinalizações quando um operador ingressa em área de risco sem os devidos EPIs.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticEpiEvasion.webp'
  },
  {
    id: 'congestionamento',
    title: 'Congestionamento',
    description: 'Identificação de lentidão, acúmulo de veículos e formação de filas em vias expressas ou pedágios.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticCongestion2.webp'
  },
  {
    id: 'ausencia-veiculo',
    title: 'Ausência de Veículo',
    description: 'Alerta instantâneo quando um veículo programado desocupa uma área de monitoramento ou doca específica.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticVehicleEvasion2.webp'
  },
  
  {
    id: 'radar',
    title: 'Radar de Velocidade',
    description: 'Combinação de telemetria de sensores de radar para cálculo exato de velocidade, direção e distância.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticRadar2.webp'
  },
  {
    id: 'deteccao-epi',
    title: 'Detecção de EPI',
    description: 'Verificação contínua e inteligente do uso obrigatório de capacetes de segurança, coletes e calçados.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticEpiIntrusion.webp'
  },
  
  {
    id: 'animais',
    title: 'Detecção de Animais',
    description: 'Rastreamento e detecção de animais de grande, médio ou pequeno porte para preservação e proteção perimetral.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticAnimal2.webp'
  },
  {
    id: 'mudanca-cena',
    title: 'Mudança de Cenário',
    description: 'Identificação instantânea de adulteração física na câmera, como desvio de foco, giro, desfoque ou cobertura.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticSceneChange.webp'
  },
  
  {
    id: 'aglomeracao',
    title: 'Aglomeração',
    description: 'Identificação automática de excesso de pessoas agrupadas em locais restritos ou vias de circulação.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticAgglomeration2.webp'
  },
  {
    id: 'evasao',
    title: 'Evasão',
    description: 'Monitoramento contra evasão ou passagem indevida por portões ou catracas no sentido contrário.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticEvasion2.webp'
  },
  {
    id: 'inatividade',
    title: 'Inatividade',
    description: 'Deteção de ociosidade operacional ou ausência prolongada em postos de trabalho críticos obrigatórios.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticInactivity2.webp'
  },
  {
    id: 'permanencia',
    title: 'Permanência',
    description: 'Alerta de permanência excessiva de pessoas ou veículos fora da janela de tempo autorizada em uma zona.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticPermanence2.webp'
  },
  
  {
    id: 'gravacao',
    title: 'Gravação',
    description: 'Módulo que permite a gravação contínua ou por detecção de movimento e armazenamento de vídeos da câmera.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/recording_module.webp'

  },
  {
    id: 'timelapse',
    title: 'Timelapse',
    description: 'Módulo que permite a criação automática de vídeos de timelapse a partir de capturas de imagens agendadas.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/timelapse_module.webp'
  },
  {
    id: 'camera-inativa',
    title: 'Câmera Inativa',
    description: 'Módulo que monitora a integridade da câmera e alerta imediatamente no caso de perda de conexão ou sinal.',
    status: 'ativo',
    imageUrl: '/assets/images/modules/analyticInactiveCamera.webp'
  },
];

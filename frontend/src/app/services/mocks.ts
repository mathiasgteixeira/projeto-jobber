import { Service } from '@/features/services'
import { StatusType } from '@/features/services'

const baseCreator = (name: string, id: string) => ({
  id,
  name,
  avatarUrl: null as string | null
})

const typeService = (name: string, label: string, id: string) => ({
  id,
  name,
  label
})

export const mockServices: Service[] = [
  {
    id: '1',
    title: 'Desenvolvimento de Landing Page Responsiva',
    description:
      'Preciso de um desenvolvedor front-end para criar uma landing page moderna e responsiva para meu novo produto. Deve incluir formulário de contato e integração com analytics.',
    status: StatusType.OPEN,
    price: '1500.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-09T23:59:59.000Z',
    creatorId: 'creator-1',
    typeServiceId: 'type-1',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Carlos Silva', 'creator-1'),
    typeService: typeService(
      'DESENVOLVIMENTO_SOFTWARE',
      'Desenvolvimento de Software',
      'type-1'
    ),
    address: null,
    candidatures: []
  },
  {
    id: '2',
    title: 'Designer para Identidade Visual',
    description:
      'Busco designer criativo para desenvolver identidade visual completa incluindo logo, paleta de cores, tipografia e manual de marca.',
    status: StatusType.OPEN,
    price: '2000.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-11T23:59:59.000Z',
    creatorId: 'creator-2',
    typeServiceId: 'type-2',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Marina Costa', 'creator-2'),
    typeService: typeService('DESIGN', 'Design', 'type-2'),
    address: null,
    candidatures: []
  },
  {
    id: '3',
    title: 'Redação de Conteúdo para Blog',
    description:
      'Necessito de redator experiente para produzir 10 artigos otimizados para SEO sobre marketing digital, cada um com aproximadamente 1500 palavras.',
    status: StatusType.OPEN,
    price: '800.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-18T23:59:59.000Z',
    creatorId: 'creator-3',
    typeServiceId: 'type-3',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Ana Martins', 'creator-3'),
    typeService: typeService('REDACAO', 'Redação', 'type-3'),
    address: null,
    candidatures: []
  },
  {
    id: '4',
    title: 'Consultoria em Marketing Digital',
    description:
      'Procuro consultor especializado em marketing digital para análise de estratégia atual e desenvolvimento de plano de ação para redes sociais.',
    status: StatusType.OPEN,
    price: '1200.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-07T23:59:59.000Z',
    creatorId: 'creator-4',
    typeServiceId: 'type-4',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Ricardo Souza', 'creator-4'),
    typeService: typeService('CONSULTORIA', 'Consultoria', 'type-4'),
    address: null,
    candidatures: []
  },
  {
    id: '5',
    title: 'Desenvolvimento de App Mobile',
    description:
      'Necessito de desenvolvedor React Native para criar aplicativo de delivery. O app deve ter autenticação, carrinho de compras e integração com pagamento.',
    status: StatusType.OPEN,
    price: '8000.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-03-06T23:59:59.000Z',
    creatorId: 'creator-5',
    typeServiceId: 'type-1',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Felipe Santos', 'creator-5'),
    typeService: typeService(
      'DESENVOLVIMENTO_SOFTWARE',
      'Desenvolvimento de Software',
      'type-1'
    ),
    address: null,
    candidatures: []
  },
  {
    id: '6',
    title: 'Edição de Vídeos para YouTube',
    description:
      'Busco editor de vídeos para canal de YouTube. Preciso de edição de 4 vídeos por mês com cortes, legendas, efeitos e thumbnail.',
    status: StatusType.OPEN,
    price: '600.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-11T23:59:59.000Z',
    creatorId: 'creator-6',
    typeServiceId: 'type-5',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Julia Oliveira', 'creator-6'),
    typeService: typeService('EDICAO_VIDEO', 'Edição de Vídeo', 'type-5'),
    address: null,
    candidatures: []
  },
  {
    id: '7',
    title: 'Gestão de Redes Sociais',
    description:
      'Preciso de social media para gerenciar Instagram e Facebook. Inclui criação de conteúdo, agendamento de posts e análise de métricas.',
    status: StatusType.OPEN,
    price: '1800.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-09T23:59:59.000Z',
    creatorId: 'creator-7',
    typeServiceId: 'type-6',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Beatriz Lima', 'creator-7'),
    typeService: typeService('MARKETING', 'Marketing', 'type-6'),
    address: null,
    candidatures: []
  },
  {
    id: '8',
    title: 'Tradução de Documentos Técnicos',
    description:
      'Necessito de tradutor inglês-português para traduzir documentação técnica de software. Aproximadamente 50 páginas.',
    status: StatusType.OPEN,
    price: '900.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-14T23:59:59.000Z',
    creatorId: 'creator-8',
    typeServiceId: 'type-7',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Pedro Almeida', 'creator-8'),
    typeService: typeService('TRADUCAO', 'Tradução', 'type-7'),
    address: null,
    candidatures: []
  },
  {
    id: '9',
    title: 'Design de Interface para SaaS',
    description:
      'Busco UI/UX designer para criar interface de plataforma SaaS. Preciso de wireframes, protótipos e design system completo.',
    status: StatusType.OPEN,
    price: '4500.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-25T23:59:59.000Z',
    creatorId: 'creator-9',
    typeServiceId: 'type-2',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Camila Rocha', 'creator-9'),
    typeService: typeService('DESIGN', 'Design', 'type-2'),
    address: null,
    candidatures: []
  },
  {
    id: '10',
    title: 'Criação de Logo e Marca',
    description:
      'Startup de tecnologia precisa de logo profissional, manual de marca e aplicação em diferentes materiais.',
    status: StatusType.OPEN,
    price: '1800.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-14T23:59:59.000Z',
    creatorId: 'creator-10',
    typeServiceId: 'type-2',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Roberto Dias', 'creator-10'),
    typeService: typeService('DESIGN', 'Design', 'type-2'),
    address: null,
    candidatures: []
  },
  {
    id: '11',
    title: 'Desenvolvimento de API REST',
    description:
      'Necessito de desenvolvedor backend para criar API RESTful com Node.js, banco de dados MongoDB e documentação completa.',
    status: StatusType.OPEN,
    price: '3500.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-19T23:59:59.000Z',
    creatorId: 'creator-11',
    typeServiceId: 'type-1',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Lucas Ferreira', 'creator-11'),
    typeService: typeService(
      'DESENVOLVIMENTO_SOFTWARE',
      'Desenvolvimento de Software',
      'type-1'
    ),
    address: null,
    candidatures: []
  },
  {
    id: '12',
    title: 'Copywriting para E-commerce',
    description:
      'Preciso de copywriter para escrever descrições de produtos, páginas de categoria e emails de marketing para loja virtual.',
    status: StatusType.OPEN,
    price: '1100.00',
    startDate: '2025-02-01T00:00:00.000Z',
    endDate: '2025-02-11T23:59:59.000Z',
    creatorId: 'creator-12',
    typeServiceId: 'type-3',
    selectedUserId: null,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    creator: baseCreator('Fernanda Reis', 'creator-12'),
    typeService: typeService('REDACAO', 'Redação', 'type-3'),
    address: null,
    candidatures: []
  }
]

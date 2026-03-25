import { Prisma, ReviewRole } from '@prisma/client';

const P = 'POSITIVE' as const;
const N = 'NEGATIVE' as const;

export const typeServiceData = [
  { name: 'DESENVOLVIMENTO_SOFTWARE', label: 'Desenvolvimento de Software' },
  { name: 'SUPORTE_TI', label: 'Suporte de TI' },
  { name: 'DESIGN', label: 'Design' },
  { name: 'EDICAO_VIDEO', label: 'Edição de Vídeo' },
  { name: 'MARKETING', label: 'Marketing' },
  { name: 'ADMINISTRATIVO', label: 'Administrativo' },
  { name: 'CONSULTORIA', label: 'Consultoria' },
  { name: 'LOGISTICA', label: 'Logística' },
  { name: 'CONSTRUCAO', label: 'Construção' },
  { name: 'MANUTENCAO', label: 'Manutenção' },
  { name: 'ELETRICA', label: 'Elétrica' },
  { name: 'JARDINAGEM', label: 'Jardinagem' },
  { name: 'LIMPEZA', label: 'Limpeza' },
  { name: 'SERVICOS_DOMESTICOS', label: 'Serviços Domésticos' },
  { name: 'SERVICOS_GERAIS', label: 'Serviços Gerais' },
  { name: 'ENSINO', label: 'Ensino' },
  { name: 'TRADUCAO', label: 'Tradução' },
  { name: 'EVENTOS', label: 'Eventos' },
  { name: 'REDACAO', label: 'Redação' },
] satisfies Prisma.TypeServiceCreateManyInput[];

export const reviewTagsData = [
  // CONTRACTOR avaliando JOBBER — positivas
  {
    name: 'qualidade_excelente',
    label: 'Qualidade excelente',
    role: ReviewRole.CONTRACTOR,
    sentiment: P,
  },
  {
    name: 'entrega_no_prazo',
    label: 'Entrega no prazo',
    role: ReviewRole.CONTRACTOR,
    sentiment: P,
  },
  {
    name: 'proativo',
    label: 'Proativo',
    role: ReviewRole.CONTRACTOR,
    sentiment: P,
  },
  {
    name: 'atencioso_detalhes',
    label: 'Atencioso aos detalhes',
    role: ReviewRole.CONTRACTOR,
    sentiment: P,
  },
  {
    name: 'contrataria_novamente',
    label: 'Contrataria novamente',
    role: ReviewRole.CONTRACTOR,
    sentiment: P,
  },

  // CONTRACTOR avaliando JOBBER — negativas
  {
    name: 'atrasos_na_entrega',
    label: 'Atrasos na entrega',
    role: ReviewRole.CONTRACTOR,
    sentiment: N,
  },
  {
    name: 'trabalho_abaixo_esperado',
    label: 'Trabalho abaixo do esperado',
    role: ReviewRole.CONTRACTOR,
    sentiment: N,
  },
  {
    name: 'faltou_comprometimento_j',
    label: 'Faltou comprometimento',
    role: ReviewRole.CONTRACTOR,
    sentiment: N,
  },
  {
    name: 'nao_contrataria_novamente',
    label: 'Não contrataria novamente',
    role: ReviewRole.CONTRACTOR,
    sentiment: N,
  },

  // JOBBER avaliando CONTRACTOR — positivas
  {
    name: 'pagamento_em_dia',
    label: 'Pagamento em dia',
    role: ReviewRole.JOBBER,
    sentiment: P,
  },
  {
    name: 'escopo_bem_definido',
    label: 'Escopo bem definido',
    role: ReviewRole.JOBBER,
    sentiment: P,
  },
  {
    name: 'respeitoso',
    label: 'Respeitoso',
    role: ReviewRole.JOBBER,
    sentiment: P,
  },
  {
    name: 'boa_comunicacao_c',
    label: 'Boa comunicação',
    role: ReviewRole.JOBBER,
    sentiment: P,
  },
  {
    name: 'trabalharia_novamente',
    label: 'Trabalharia novamente',
    role: ReviewRole.JOBBER,
    sentiment: P,
  },

  // JOBBER avaliando CONTRACTOR — negativas
  {
    name: 'pagamento_atrasado',
    label: 'Pagamento atrasado',
    role: ReviewRole.JOBBER,
    sentiment: N,
  },
  {
    name: 'mudancas_frequentes_escopo',
    label: 'Mudanças frequentes no escopo',
    role: ReviewRole.JOBBER,
    sentiment: N,
  },
  {
    name: 'expectativas_irreais',
    label: 'Expectativas irreais',
    role: ReviewRole.JOBBER,
    sentiment: N,
  },
  {
    name: 'nao_trabalharia_novamente',
    label: 'Não trabalharia novamente',
    role: ReviewRole.JOBBER,
    sentiment: N,
  },

  // Neutras — positivas
  {
    name: 'profissional',
    label: 'Profissional',
    role: ReviewRole.NEUTRAL,
    sentiment: P,
  },
  {
    name: 'organizado',
    label: 'Organizado',
    role: ReviewRole.NEUTRAL,
    sentiment: P,
  },
  {
    name: 'flexivel',
    label: 'Flexível',
    role: ReviewRole.NEUTRAL,
    sentiment: P,
  },
  {
    name: 'colaborativo',
    label: 'Colaborativo',
    role: ReviewRole.NEUTRAL,
    sentiment: P,
  },
  { name: 'pontual', label: 'Pontual', role: ReviewRole.NEUTRAL, sentiment: P },

  // Neutras — negativas
  {
    name: 'desorganizado',
    label: 'Desorganizado',
    role: ReviewRole.NEUTRAL,
    sentiment: N,
  },
  {
    name: 'dificuldade_comunicacao',
    label: 'Dificuldade na comunicação',
    role: ReviewRole.NEUTRAL,
    sentiment: N,
  },
  {
    name: 'faltou_comprometimento',
    label: 'Faltou comprometimento',
    role: ReviewRole.NEUTRAL,
    sentiment: N,
  },
] satisfies Prisma.ReviewTagCreateManyInput[];

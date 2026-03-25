import { StatusType } from '../enums'

export enum ServiceType {
  DESENVOLVIMENTO_SOFTWARE = 'DESENVOLVIMENTO_SOFTWARE',
  SUPORTE_TI = 'SUPORTE_TI',
  DESIGN = 'DESIGN',
  EDICAO_VIDEO = 'EDICAO_VIDEO',
  MARKETING = 'MARKETING',
  ADMINISTRATIVO = 'ADMINISTRATIVO',
  CONSULTORIA = 'CONSULTORIA',
  LOGISTICA = 'LOGISTICA',
  CONSTRUCAO = 'CONSTRUCAO',
  MANUTENCAO = 'MANUTENCAO',
  ELETRICA = 'ELETRICA',
  JARDINAGEM = 'JARDINAGEM',
  LIMPEZA = 'LIMPEZA',
  SERVICOS_DOMESTICOS = 'SERVICOS_DOMESTICOS',
  SERVICOS_GERAIS = 'SERVICOS_GERAIS',
  ENSINO = 'ENSINO',
  TRADUCAO = 'TRADUCAO',
  EVENTOS = 'EVENTOS',
  REDACAO = 'REDACAO'
}

export const ServiceTypeLabel: Record<ServiceType, string> = {
  [ServiceType.DESENVOLVIMENTO_SOFTWARE]: 'Desenvolvimento de Software',
  [ServiceType.SUPORTE_TI]: 'Suporte de TI',
  [ServiceType.DESIGN]: 'Design',
  [ServiceType.EDICAO_VIDEO]: 'Edição de Vídeo',
  [ServiceType.MARKETING]: 'Marketing',
  [ServiceType.ADMINISTRATIVO]: 'Administrativo',
  [ServiceType.CONSULTORIA]: 'Consultoria',
  [ServiceType.LOGISTICA]: 'Logística',
  [ServiceType.CONSTRUCAO]: 'Construção',
  [ServiceType.MANUTENCAO]: 'Manutenção',
  [ServiceType.ELETRICA]: 'Elétrica',
  [ServiceType.JARDINAGEM]: 'Jardinagem',
  [ServiceType.LIMPEZA]: 'Limpeza',
  [ServiceType.SERVICOS_DOMESTICOS]: 'Serviços Domésticos',
  [ServiceType.SERVICOS_GERAIS]: 'Serviços Gerais',
  [ServiceType.ENSINO]: 'Ensino',
  [ServiceType.TRADUCAO]: 'Tradução',
  [ServiceType.EVENTOS]: 'Eventos',
  [ServiceType.REDACAO]: 'Redação'
}

export type ServiceTrackingStep = {
  key: StatusType
  label: string
  status: StatusType
}

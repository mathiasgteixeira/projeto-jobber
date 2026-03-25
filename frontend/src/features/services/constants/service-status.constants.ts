import { StatusType } from '../enums'
import { ServiceTrackingStep } from './service-types.constants'

export const StatusTypeLabel: Record<StatusType, string> = {
  [StatusType.OPEN]: 'Aberto',
  [StatusType.IN_PROGRESS]: 'Em andamento',
  [StatusType.WAITING_APPROVAL]: 'Aguardando aprovação',
  [StatusType.COMPLETED]: 'Completo',
  [StatusType.WAITING_PAYMENT]: 'Aguardando pagamento'
}

export function getStatusBadgeClassName(status: StatusType): string {
  switch (status) {
    case StatusType.OPEN:
      return 'bg-[#10b981] hover:bg-[#0d9668] text-white border-0'
    case StatusType.IN_PROGRESS:
      return 'bg-blue-100 text-blue-800 border-blue-200'
    case StatusType.COMPLETED:
      return 'bg-green-100 text-green-800 border-green-200 border-0'
    case StatusType.WAITING_PAYMENT:
      return 'bg-amber-100 text-amber-800 border-amber-200 border-0'
    case StatusType.WAITING_APPROVAL:
      return 'bg-purple-100 text-purple-800 border-purple-200 border-0'
    default:
      return ''
  }
}

export const progressBarSteps: ServiceTrackingStep[] = [
  {
    key: StatusType.OPEN,
    label: StatusTypeLabel[StatusType.OPEN],
    status: StatusType.OPEN
  },
  {
    key: StatusType.IN_PROGRESS,
    label: StatusTypeLabel[StatusType.IN_PROGRESS],
    status: StatusType.IN_PROGRESS
  },
  {
    key: StatusType.WAITING_APPROVAL,
    label: StatusTypeLabel[StatusType.WAITING_APPROVAL],
    status: StatusType.WAITING_APPROVAL
  },
  {
    key: StatusType.COMPLETED,
    label: StatusTypeLabel[StatusType.COMPLETED],
    status: StatusType.COMPLETED
  }
]

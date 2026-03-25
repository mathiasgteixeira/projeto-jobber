import {
  StatusType,
  SERVICE_STATUS_FILTER_ALL
} from '@/features/services/enums'
import { StatusTypeLabel } from '@/features/services/constants'

export enum TabValue {
  CREATED = 'created',
  PARTICIPATING = 'participating',
  REJECTED = 'rejected'
}

export type ServiceStatusFilter = typeof SERVICE_STATUS_FILTER_ALL | StatusType

export const SERVICE_STATUS_FILTER_OPTIONS: readonly ServiceStatusFilter[] = [
  SERVICE_STATUS_FILTER_ALL,
  StatusType.OPEN,
  StatusType.IN_PROGRESS,
  StatusType.WAITING_APPROVAL,
  StatusType.COMPLETED
]

export const ServiceStatusFilterLabel: Record<ServiceStatusFilter, string> = {
  [SERVICE_STATUS_FILTER_ALL]: 'Todos',
  [StatusType.OPEN]: 'Abertos',
  [StatusType.IN_PROGRESS]: StatusTypeLabel[StatusType.IN_PROGRESS],
  [StatusType.WAITING_APPROVAL]: StatusTypeLabel[StatusType.WAITING_APPROVAL],
  [StatusType.WAITING_PAYMENT]: StatusTypeLabel[StatusType.WAITING_PAYMENT],
  [StatusType.COMPLETED]: 'Concluídos'
}

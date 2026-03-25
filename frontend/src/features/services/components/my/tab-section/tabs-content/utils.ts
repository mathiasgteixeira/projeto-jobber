import type { MyService } from '@/features/services/types'
import {
  ServiceStatusFilter,
  ServiceStatusFilterLabel,
  TabValue
} from '../constants'
import {
  ServiceRole,
  SERVICE_STATUS_FILTER_ALL
} from '@/features/services/enums'

const TAB_ROLE_MAP: Record<TabValue, ServiceRole> = {
  [TabValue.CREATED]: ServiceRole.CREATOR,
  [TabValue.PARTICIPATING]: ServiceRole.JOBBER,
  [TabValue.REJECTED]: ServiceRole.REJECTED
}

export function filterByTabAndStatus(
  services: MyService[],
  tab: TabValue,
  statusFilter: ServiceStatusFilter
): MyService[] {
  const role = TAB_ROLE_MAP[tab]
  const matchesStatus = (s: MyService) =>
    statusFilter === SERVICE_STATUS_FILTER_ALL || s.status === statusFilter
  return services.filter((s) => s.myRole === role && matchesStatus(s))
}

const TAB_EMPTY_MESSAGES: Record<
  TabValue,
  { all: string; filtered: (label: string) => string }
> = {
  [TabValue.CREATED]: {
    all: 'Você ainda não criou nenhum serviço.',
    filtered: (label) =>
      `Você não tem serviços criados com o status "${label}".`
  },
  [TabValue.PARTICIPATING]: {
    all: 'Você ainda não está participando de nenhum serviço.',
    filtered: (label) =>
      `Você não está participando de serviços com o status "${label}".`
  },
  [TabValue.REJECTED]: {
    all: 'Nenhuma candidatura rejeitada.',
    filtered: (label) =>
      `Nenhuma candidatura rejeitada com o status "${label}".`
  }
}

export function getEmptyMessage(
  tab: TabValue,
  statusFilter: ServiceStatusFilter
): string {
  const messages = TAB_EMPTY_MESSAGES[tab]
  if (statusFilter === SERVICE_STATUS_FILTER_ALL) {
    return messages.all
  }
  return messages.filtered(ServiceStatusFilterLabel[statusFilter])
}

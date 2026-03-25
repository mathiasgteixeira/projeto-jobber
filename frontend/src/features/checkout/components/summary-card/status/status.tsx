import { Badge } from '@/shared/components/ui'
import { StatusType } from '@/features/services/enums'
import {
  getStatusBadgeClassName,
  StatusTypeLabel
} from '@/features/services/constants/service-status.constants'

type SummaryCardServiceStatusProps = {
  status: StatusType
}

export function SummaryCardServiceStatus(props: SummaryCardServiceStatusProps) {
  const { status } = props

  const currentStatusLabel = StatusTypeLabel[status as StatusType]
  const currentStatusBadgeClassName = getStatusBadgeClassName(
    status as StatusType
  )

  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">Status</span>
      <Badge className={`${currentStatusBadgeClassName} border`}>
        {currentStatusLabel}
      </Badge>
    </div>
  )
}

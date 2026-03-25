import { Badge } from '@/shared/components/ui/badge'
import { Card } from '@/shared/components/ui/card'

import { CardHeader } from '@/shared/components/ui/card'
import { CardTitle } from '@/shared/components/ui/card'

import { Clock } from 'lucide-react'
import { Service } from '../../../../types'
import { formatDeadline, WITHOUT_DEADLINE_TEXT } from '@/shared/lib'
import { getStatusBadgeClassName } from '../../../../constants'
import { StatusTypeLabel } from '../../../../constants'

type ServiceTrackingContentServiceInfoCardProps = {
  service: Service
}

export function ServiceTrackingContentServiceInfoCard(
  props: ServiceTrackingContentServiceInfoCardProps
) {
  const { service } = props

  return (
    <Card className="shadow-sm p-3">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl text-[#0d4a5f] mb-2">
              {service.title}
            </CardTitle>

            <Badge
              className={`${getStatusBadgeClassName(service.status)} border`}
            >
              {StatusTypeLabel[service.status]}
            </Badge>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Prazo</p>
            <div className="flex items-center gap-1 text-sm font-semibold text-gray-900">
              <Clock className="w-4 h-4 text-[#f7be16]" />
              {service.endDate
                ? formatDeadline(service.endDate)
                : WITHOUT_DEADLINE_TEXT}
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}

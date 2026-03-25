import { Calendar, MapPin } from 'lucide-react'
import type { Service } from '@/features/services/types'
import { formatDeadline } from '@/shared/lib/format/format-deadline'
import { REMOTE_TEXT, PRESENTIAL_TEXT } from '@/app/services/[id]/constants'

export type SummaryCardServiceDetailsProps = {
  service: Service
}

export function SummaryCardServiceDetails(
  props: SummaryCardServiceDetailsProps
) {
  const { service } = props

  return (
    <div className="space-y-3">
      {service.endDate && (
        <div className="flex items-start gap-3">
          <Calendar className="w-4 h-4 text-[#f7be16] mt-0.5 shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Prazo</p>
            <p className="text-sm font-medium text-gray-900">
              {formatDeadline(service.endDate)}
            </p>
          </div>
        </div>
      )}

      <div className="flex items-start gap-3">
        <MapPin className="w-4 h-4 text-[#f7be16] mt-0.5 shrink-0" />
        <div>
          <p className="text-xs text-muted-foreground">Tipo</p>
          <p className="text-sm font-medium text-gray-900">
            {service.isRemote ? REMOTE_TEXT : PRESENTIAL_TEXT}
          </p>
        </div>
      </div>
    </div>
  )
}

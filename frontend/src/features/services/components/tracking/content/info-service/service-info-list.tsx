import { formatISOToBrazilianDate } from '@/shared/lib'
import { PRESENTIAL_TEXT, REMOTE_TEXT } from '@/app/services/[id]/constants'
import type { Service } from '@/features/services/types'

type ServiceInfoListProps = {
  service: Service
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  )
}

export function ServiceInfoList({ service }: ServiceInfoListProps) {
  return (
    <div className="space-y-3 text-sm">
      <InfoRow label="Categoria" value={service.typeService.label} />
      <InfoRow
        label="Localidade"
        value={service.isRemote ? REMOTE_TEXT : PRESENTIAL_TEXT}
      />
      <InfoRow
        label="Início"
        value={formatISOToBrazilianDate(service.startDate)}
      />
    </div>
  )
}

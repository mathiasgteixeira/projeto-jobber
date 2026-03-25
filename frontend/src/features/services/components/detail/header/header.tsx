import { Badge } from '@/shared/components/ui'
import { MapPin, Calendar, Clock, CheckCircle2 } from 'lucide-react'
import { StatusType } from '@/features/services/enums'
import { getStatusBadgeClassName } from '@/features/services/constants'
import { formatCompletedAt } from '@/shared/lib/format/format-deadline'

export type HeaderProps = {
  title: string
  categoryLabel: string
  statusLabel: string
  status?: StatusType
  publishedAt: string
  location: string
  deadline: string
  completedAt?: string | null
  isRejected?: boolean
}

export function Header(props: HeaderProps) {
  const {
    title,
    categoryLabel,
    statusLabel,
    status,
    publishedAt,
    location,
    deadline,
    completedAt,
    isRejected
  } = props

  const isCompleted = status === StatusType.COMPLETED && !isRejected

  const renderStatusLabel = () => {
    if (isCompleted) {
      return (
        <>
          <CheckCircle2 className="w-3 h-3 mr-1.5" />
          <p>Serviço finalizado</p>
        </>
      )
    }
    return statusLabel
  }

  const className = status
    ? `${getStatusBadgeClassName(status)} px-3 py-1`
    : undefined
  const variant = status ? undefined : 'outline'

  const getDeadineLabel = () => {
    if (isCompleted && completedAt)
      return `Concluído em ${formatCompletedAt(completedAt)}`

    return `Prazo: ${deadline}`
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex flex-wrap gap-3 mb-4">
        <Badge className="bg-[#0d4a5f] hover:bg-[#0b3d4f] text-white border-0 px-3 py-1">
          {categoryLabel}
        </Badge>

        {statusLabel && !isRejected && (
          <Badge variant={variant} className={className}>
            {renderStatusLabel()}
          </Badge>
        )}
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
        {title}
      </h1>

      {isCompleted && (
        <p className="text-sm text-gray-600 mb-4 bg-green-50 p-3 rounded-lg border border-green-200">
          Este serviço foi concluído com sucesso.
        </p>
      )}

      <div className="flex flex-wrap gap-y-3 gap-x-6 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#f7be16]" />
          <span>Publicação: {publishedAt}</span>
        </div>

        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#f7be16]" />
          <span>{location}</span>
        </div>

        <div className="flex items-center gap-2 text-[#0d4a5f] font-medium bg-blue-50 px-2 py-1 rounded-md">
          <Calendar className="w-4 h-4 text-[#0d4a5f]" />
          <span>{getDeadineLabel()}</span>
        </div>
      </div>
    </div>
  )
}

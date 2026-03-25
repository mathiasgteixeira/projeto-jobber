'use client'

import { Card, Badge, Button } from '@/shared/components/ui'
import { Clock, Monitor, MapPin, Users, XCircle } from 'lucide-react'
import { formatDeadline, WITHOUT_DEADLINE_TEXT } from '@/shared/lib'
import {
  StatusTypeLabel,
  getStatusBadgeClassName
} from '@/features/services/constants'
import { StatusType } from '@/features/services/enums'
import type { Service, OnViewDetailsParams } from '@/features/services/types'
import {
  MY_SERVICE_CARD_STYLES,
  MY_SERVICE_CARD_ICONS
} from './my-service-card.constants'
import { formatCurrency } from '@/shared/lib'

const REJECTED_CARD_STYLE = {
  card: 'border-l-4 border-l-red-400 bg-red-50/20 hover:shadow-md hover:bg-red-50/30 opacity-80',
  footer: 'bg-red-50/30',
  contentMuted: true
}

type Props = {
  service: Service
  onViewDetails: (params: OnViewDetailsParams) => void
  isRejected?: boolean
}

export function MyServiceCard({
  service,
  onViewDetails,
  isRejected = false
}: Props) {
  const {
    id,
    title,
    status,
    price,
    endDate,
    typeService,
    candidatures,
    isRemote
  } = service

  const style = isRejected
    ? REJECTED_CARD_STYLE
    : (MY_SERVICE_CARD_STYLES[status] ??
      MY_SERVICE_CARD_STYLES[StatusType.OPEN])
  const statusIcon = isRejected ? null : MY_SERVICE_CARD_ICONS[status]
  const deadlineText = endDate ? formatDeadline(endDate) : WITHOUT_DEADLINE_TEXT
  const candidatesCount = candidatures?.length ?? 0
  const isOpen = status === StatusType.OPEN

  return (
    <Card
      className={`overflow-hidden transition-all duration-300 flex flex-col h-full ${style.card} group`}
    >
      <div className="p-5 flex-1 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <Badge variant="secondary" className="w-fit text-xs">
              {typeService?.label ?? '—'}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              {isRemote ? (
                <>
                  <Monitor className="w-3 h-3" />
                  <span>Remoto</span>
                </>
              ) : (
                <>
                  <MapPin className="w-3 h-3" />
                  <span>Presencial</span>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {isRejected ? (
              <>
                <XCircle className="w-4 h-4 text-red-500" aria-hidden />
                <Badge className="text-xs bg-red-100 text-red-800 border-red-200 border-0">
                  Candidatura recusada
                </Badge>
              </>
            ) : (
              <>
                {statusIcon}
                <Badge className={`text-xs ${getStatusBadgeClassName(status)}`}>
                  {StatusTypeLabel[status]}
                </Badge>
              </>
            )}
          </div>
        </div>

        <div>
          <h3
            className={`font-semibold text-lg mb-2 line-clamp-2 transition-colors ${
              style.contentMuted
                ? 'text-muted-foreground group-hover:text-foreground'
                : 'group-hover:text-primary'
            }`}
          >
            {title}
          </h3>
          <div className="flex items-center justify-between mt-3">
            {isOpen && !isRejected && (
              <Badge
                variant="outline"
                className="flex items-center gap-1 font-normal bg-background/50"
              >
                <Users className="w-3 h-3 text-muted-foreground" />
                <span>{candidatesCount} candidatos</span>
              </Badge>
            )}
            <span
              className={`font-bold text-lg ${
                style.contentMuted ? 'text-muted-foreground' : 'text-foreground'
              }`}
            >
              <span className="text-xs font-normal text-muted-foreground">
                R${''}
              </span>
              {formatCurrency(Number(price)).replace('R$', '')}
            </span>
          </div>
        </div>
      </div>

      <div className={`p-4 border-t space-y-3 ${style.footer}`}>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Prazo: {deadlineText}</span>
        </div>
        <Button
          variant="outlineMuted"
          size="sm"
          onClick={() => onViewDetails({ id, status, isRejected })}
          className="w-full"
        >
          Detalhes
        </Button>
      </div>
    </Card>
  )
}

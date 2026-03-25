import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from '@/shared/components/ui/card'
import { Badge } from '@/shared/components/ui/badge'
import { Button } from '@/shared/components/ui/button'
import { Edit, Loader2 } from 'lucide-react'
import { CandidatureStatus } from '@/features/candidature/api/candidature-api.types'
import {
  formatCurrency,
  formatDeadline,
  WITHOUT_DEADLINE_TEXT
} from '@/shared/lib'

type ApplicationCardProps = {
  status: CandidatureStatus
  proposedPrice: number
  proposedDeadline: string
  onEditProposal?: () => void
  onCancelApplication?: () => void
  isCancelling?: boolean
}

const BADGE_VARIANTS: Record<
  CandidatureStatus,
  { className: string; label: string }
> = {
  [CandidatureStatus.PENDING]: {
    className:
      'bg-yellow-50 text-yellow-700 hover:bg-yellow-50 border border-yellow-200 font-normal',
    label: 'Aguardando resposta'
  },
  [CandidatureStatus.SELECTED]: {
    className:
      'bg-green-50 text-green-700 hover:bg-green-50 border border-green-200 font-normal',
    label: 'Selecionado'
  },
  [CandidatureStatus.REJECTED]: {
    className:
      'bg-red-50 text-red-600 hover:bg-red-50 border border-red-200 font-normal',
    label: 'Proposta recusada'
  }
}

export function ApplicationCard(props: ApplicationCardProps) {
  const {
    status,
    proposedPrice,
    proposedDeadline,
    onEditProposal,
    onCancelApplication,
    isCancelling
  } = props

  const isPending = status === CandidatureStatus.PENDING
  const isRejected = status === CandidatureStatus.REJECTED

  const getBadge = () => {
    const variant = BADGE_VARIANTS[status]

    if (!variant) return null
    return <Badge className={variant.className}>{variant.label}</Badge>
  }

  const renderButtonLabel = () => {
    if (isCancelling) return <Loader2 className="w-4 h-4 animate-spin" />
    return 'Cancelar candidatura'
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg text-[#0d4a5f]">
            Sua candidatura
          </CardTitle>
          {getBadge()}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Valor proposto
            </p>
            <p className="text-2xl font-bold text-[#0d4a5f]">
              {formatCurrency(proposedPrice)}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Prazo proposto
            </p>
            <p className="text-lg font-semibold text-gray-700">
              {proposedDeadline
                ? formatDeadline(proposedDeadline)
                : WITHOUT_DEADLINE_TEXT}
            </p>
          </div>
        </div>

        {isPending && (
          <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">
            <Button
              variant="outline"
              size="sm"
              className="w-full gap-2 h-9"
              onClick={onEditProposal}
            >
              <Edit className="w-4 h-4" />
              Editar proposta
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="w-full gap-2 h-9 bg-red-50! text-red-600! hover:bg-red-100! hover:text-red-700! border-red-200! font-normal"
              onClick={onCancelApplication}
            >
              {renderButtonLabel()}
            </Button>
          </div>
        )}

        {isRejected && (
          <div className="pt-2 border-t border-gray-100">
            <p className="text-sm text-muted-foreground">
              O contratante optou por outro profissional.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

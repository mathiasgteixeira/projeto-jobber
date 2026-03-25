import { CardHeader, CardTitle } from '@/shared/components/ui/card'
import { StatusType } from '@/features/services/enums'

type HeaderProps = {
  status: StatusType
  isRejected?: boolean
}

export function Header(props: HeaderProps) {
  const { status, isRejected = false } = props

  const isCompleted = status === StatusType.COMPLETED
  const shouldShowCompletedInfo = isCompleted && !isRejected

  const renderStatusLabel = () =>
    shouldShowCompletedInfo ? 'Valor final pago' : 'Orçamento estimado'

  return (
    <CardHeader className="pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
        {renderStatusLabel()}
      </CardTitle>
    </CardHeader>
  )
}

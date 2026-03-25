import { CardContent } from '@/shared/components/ui/card'
import { formatCurrency } from '@/shared/lib'
import { StatusType } from '@/features/services/enums'

type PriceDisplayProps = {
  price: number
  status: StatusType
  proposedPrice?: number | null
  isRejected?: boolean
}

export function PriceDisplay(props: PriceDisplayProps) {
  const { price, status, proposedPrice, isRejected } = props

  const isCompleted = status === StatusType.COMPLETED
  const shouldShowCompletedInfo = isCompleted && !isRejected
  const displayPrice =
    shouldShowCompletedInfo && !!proposedPrice ? proposedPrice : price

  const getPriceLabel = () => {
    if (shouldShowCompletedInfo) return 'Valor acordado com o profissional'
    return 'Pagamento seguro garantido pelo Jobber'
  }

  return (
    <CardContent className="pb-6">
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-[#0d4a5f]">
          {formatCurrency(displayPrice)}
        </span>
      </div>
      <p className="text-xs text-muted-foreground mt-1">{getPriceLabel()}</p>
    </CardContent>
  )
}

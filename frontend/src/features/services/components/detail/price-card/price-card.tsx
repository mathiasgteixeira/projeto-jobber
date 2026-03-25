import { Card } from '@/shared/components/ui/card'
import { Header } from './header'
import { PriceDisplay } from './price-display'
import { Footer } from './footer'
import { StatusType } from '@/features/services/enums'

type PriceCardProps = {
  price: number
  proposedPrice?: number | null
  isOwner: boolean
  hasApplied: boolean
  isRejected?: boolean
  handleApply: () => void
  onEditService: () => void
  status: StatusType
}

export function PriceCard(props: PriceCardProps) {
  const {
    price,
    proposedPrice,
    isOwner,
    hasApplied,
    isRejected = false,
    handleApply,
    onEditService,
    status
  } = props

  const serviceNotIsCompletedOrRejected =
    status !== StatusType.COMPLETED || isRejected

  return (
    <Card className="border-t-4 border-t-[#f7be16] shadow-md">
      <Header status={status} isRejected={isRejected} />

      <PriceDisplay
        price={price}
        status={status}
        proposedPrice={proposedPrice}
        isRejected={isRejected}
      />

      {serviceNotIsCompletedOrRejected && (
        <Footer
          isOwner={isOwner}
          hasApplied={hasApplied}
          isRejected={isRejected}
          onApply={handleApply}
          onEditService={onEditService}
        />
      )}
    </Card>
  )
}

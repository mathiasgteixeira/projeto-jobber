import { Clock, Home, MapPin, HandCoins } from 'lucide-react'
import { formatCurrency } from '@/shared/lib'
import { REMOTE_TEXT, PRESENTIAL_TEXT } from '@/app/services/[id]/constants'

type ServiceCardFooterProps = {
  deadlineText: string
  priceNumber: number
  isRemote: boolean
}

export function ServiceCardFooter(props: ServiceCardFooterProps) {
  const { deadlineText, priceNumber, isRemote } = props

  return (
    <div className="border-t pt-2">
      <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex min-w-0 items-center gap-1">
          <Clock className="h-4 w-4" />
          <span className="truncate">{deadlineText}</span>
        </div>

        <div className="shrink-0 flex items-center gap-1 font-semibold text-foreground">
          <HandCoins className="h-5 w-5 text-primary" />
          <span className="text-lg text-primary">
            {formatCurrency(priceNumber)}
          </span>
        </div>
      </div>

      <LocationLabel isRemote={isRemote} />
    </div>
  )
}

function LocationLabel({ isRemote }: { isRemote: boolean }) {
  const getTitle = () =>
    isRemote
      ? `Trabalho ${REMOTE_TEXT.toLowerCase()}`
      : `Trabalho ${PRESENTIAL_TEXT.toLowerCase()}`
  const title = getTitle()

  const renderIconWithLabel = () => {
    if (isRemote)
      return (
        <>
          <Home className="h-4 w-4" />
          <span>{REMOTE_TEXT}</span>
        </>
      )

    return (
      <>
        <MapPin className="h-4 w-4" />
        <span>{PRESENTIAL_TEXT}</span>
      </>
    )
  }

  return (
    <div
      className="inline-flex items-center gap-2 text-[#6B7280] text-xs bg-[#F2F5F8] rounded-md px-2 py-1 mt-2"
      title={title}
    >
      {renderIconWithLabel()}
    </div>
  )
}

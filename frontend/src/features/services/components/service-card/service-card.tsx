import { Card, Button } from '@/shared/components/ui'
import { formatDeadline, WITHOUT_DEADLINE_TEXT } from '@/shared/lib'
import type { Service } from '../../types'
import { getTypeServiceIcon } from '../../lib'
import { CategoryIcon } from './category-icon'
import { HeaderServiceCard } from './header-card'
import { ServiceCardContent } from './content'
import { ServiceCardFooter } from './footer/footer'
import { OnViewDetailsParams } from '../../types'

type ServiceCardProps = {
  service: Service
  onViewDetails?: ({ id, status }: OnViewDetailsParams) => void
}

export function ServiceCard(props: ServiceCardProps) {
  const { service, onViewDetails } = props

  const {
    creator,
    typeService,
    title,
    status,
    description,
    endDate,
    price,
    id,
    isRemote = false
  } = service

  const priceNumber = Number(price)
  const deadlineText = endDate ? formatDeadline(endDate) : WITHOUT_DEADLINE_TEXT
  const badgeText = typeService?.label ?? ''

  const IconMapped = getTypeServiceIcon(typeService?.label ?? '')

  return (
    <Card className="relative h-full overflow-hidden border-2 transition-all duration-300 group cursor-pointer hover:shadow-lg hover:border-primary/20">
      <CategoryIcon IconMapped={IconMapped} />
      <div className="flex h-full flex-col gap-4 p-5">
        <HeaderServiceCard
          creator={creator}
          badgeText={badgeText}
          typeServiceLabel={typeService?.label ?? ''}
        />

        <ServiceCardContent title={title} description={description} />

        <ServiceCardFooter
          deadlineText={deadlineText}
          priceNumber={priceNumber}
          isRemote={isRemote}
        />

        <Button
          className="w-full bg-primary hover:bg-primary/90 transition-all duration-200 group-hover:scale-[1.02] cursor-pointer"
          onClick={() => onViewDetails?.({ id, status })}
        >
          Ver detalhes
        </Button>
      </div>
    </Card>
  )
}

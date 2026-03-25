import { UserType } from '@/features/auth'
import type { Service } from '@/features/services/types'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from '@/shared/components/ui/card'
import { Badge, Separator } from '@/shared/components/ui'
import { SummaryCardSelectedCandidate } from './selected-candidate'
import { SummaryCardServiceDetails } from './service-details'
import { SummaryCardServiceStatus } from './status'
import { SummaryCardTotalPrice } from './total-price'

type ServiceSummaryCardProps = {
  service: Service
  selectedCandidate: UserType
  proposedPrice?: number
}

export function ServiceSummaryCard(props: ServiceSummaryCardProps) {
  const { service, selectedCandidate, proposedPrice } = props

  return (
    <Card className="shadow-md border-t-4 border-t-[#f7be16] h-fit sticky top-6">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-[#0d4a5f]">
          Resumo da contratação
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
          <Badge className="bg-[#0d4a5f] hover:bg-[#0b3d4f] text-white border-0">
            {service.typeService.label}
          </Badge>
        </div>

        <Separator />

        {selectedCandidate && (
          <SummaryCardSelectedCandidate selectedCandidate={selectedCandidate} />
        )}

        <Separator />

        {service && <SummaryCardServiceDetails service={service} />}

        <Separator />
        {service && <SummaryCardServiceStatus status={service.status} />}

        <Separator />
        {service && proposedPrice && (
          <SummaryCardTotalPrice proposedPrice={proposedPrice} />
        )}
      </CardContent>
    </Card>
  )
}

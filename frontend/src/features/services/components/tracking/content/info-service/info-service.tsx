import {
  Card,
  CardTitle,
  CardHeader,
  CardContent
} from '@/shared/components/ui/card'
import { Separator } from '@/shared/components/ui/separator'
import { Service } from '@/features/services/types'
import { AgreedPrice } from './agreed-price'
import { PersonSection } from './person-section'
import { ServiceInfoList } from './service-info-list'
import { getSelectedJobber } from './get-selected-jobber'

type TrackingContentInfoServiceProps = {
  service: Service
}

export function TrackingContentInfoService(
  props: TrackingContentInfoServiceProps
) {
  const { service } = props
  const jobber = getSelectedJobber(service)

  return (
    <Card className="shadow-md border-t-4 border-t-[#f7be16] sticky top-6">
      <CardHeader>
        <CardTitle className="text-lg text-[#0d4a5f]">
          Informações do serviço
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <AgreedPrice price={Number(service.price)} />

        <Separator />

        <PersonSection
          label="Contratante"
          name={service.creator.name}
          avatarUrl={service.creator.avatarUrl}
        />

        <Separator />

        <PersonSection
          label="Profissional"
          name={jobber?.name ?? 'Profissional'}
          avatarUrl={jobber?.avatarUrl ?? null}
        />

        <Separator />

        <ServiceInfoList service={service} />
      </CardContent>
    </Card>
  )
}

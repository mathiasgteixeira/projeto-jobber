import { UserType } from '@/features/auth/types'
import { ProfessionalResponsable } from './responsable'
import { ReviewSection } from './review'
import { ServiceRole } from '@/features/services/enums'

export type ProfessionalInfoProps = {
  hiredJobber: UserType
  finalPrice: number
  completedDate: string
  onViewProfile: (id: string) => void
  serviceId: string
  role: ServiceRole
}

export function ProfessionalInfo(props: ProfessionalInfoProps) {
  const {
    hiredJobber,
    finalPrice,
    completedDate,
    onViewProfile,
    serviceId,
    role
  } = props
  return (
    <div className="space-y-4">
      <ProfessionalResponsable
        hiredJobber={hiredJobber}
        finalPrice={finalPrice}
        completedDate={completedDate}
        onViewProfile={onViewProfile}
      />

      <ReviewSection serviceId={serviceId} role={role} />
    </div>
  )
}

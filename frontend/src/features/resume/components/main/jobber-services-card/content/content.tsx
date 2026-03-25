import { CardContent } from '@/shared/components/ui/card'
import { CheckCircle2, Star } from 'lucide-react'
import type { Service } from '@/features/services/types'
import { ServiceRole } from '@/features/services'
import { formatCompletedAt } from '@/shared/lib'

type ServiceWithRole = Service & { myRole?: ServiceRole }

type JobberServicesCardContentProps = {
  jobberServices: ServiceWithRole[]
  isPublic?: boolean
}

function getReceivedRating(service: ServiceWithRole): number | null {
  if (!service.reviews || service.reviews.length === 0) return null

  const isJobber = service.myRole === ServiceRole.JOBBER
  const reviewerIdToFind = isJobber ? service.creatorId : service.selectedUserId

  if (!reviewerIdToFind) return null

  const received = service.reviews.find(
    (r) => r.reviewerId === reviewerIdToFind
  )
  return received?.stars ?? null
}

export function JobberServicesCardContent(
  props: JobberServicesCardContentProps
) {
  const { jobberServices, isPublic = false } = props

  return (
    <CardContent className="pt-6 space-y-4">
      {jobberServices.map((service) => {
        const rating = getReceivedRating(service)

        return (
          <div
            key={service.id}
            className="group relative bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:border-[#f7be16]/50 transition-colors"
          >
            <div className="flex flex-col md:flex-row justify-between gap-2 md:gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-primary">
                    {service.title}
                  </h4>
                  <span className="text-xs text-gray-400 md:hidden">
                    {service.startDate}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  {service.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1 text-[#f7be16] font-medium bg-[#f7be16]/10 px-2 py-0.5 rounded-full">
                    <Star className="w-3 h-3 fill-current" />
                    {rating != null ? rating.toFixed(1) : '–'}
                  </span>

                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    Concluído
                  </span>

                  {service.myRole === ServiceRole.JOBBER &&
                    service.creator.name && (
                      <span>Cliente: {service.creator.name}</span>
                    )}
                  {service.myRole === ServiceRole.CREATOR && (
                    <span>
                      Profissional: {service.selectedUser?.name ?? '–'}
                    </span>
                  )}
                </div>
              </div>
              <div className="hidden md:flex flex-col items-end justify-between min-w-[100px]">
                <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
                  {service.endDate ? formatCompletedAt(service.endDate) : ''}
                </span>
              </div>
            </div>
          </div>
        )
      })}

      {jobberServices.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <p>
            {isPublic
              ? 'Este profissional ainda não possui serviços concluídos no Jobber.'
              : 'Complete serviços no Jobber para construir seu histórico automaticamente!'}
          </p>
        </div>
      )}
    </CardContent>
  )
}

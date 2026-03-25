import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Card } from '@/shared/components/ui'
import { Award } from 'lucide-react'
import { JobberServicesCardHeader } from './header'
import { JobberServicesCardContent } from './content'
import { servicesApi } from '@/features/services/api'
import type { Service } from '@/features/services/types'
import { StatusType } from '@/features/services'

type JobberServicesCardProps = {
  isPublic?: boolean
}

export function JobberServicesCard({
  isPublic = false
}: JobberServicesCardProps) {
  const params = useParams<{ id?: string }>()
  const [jobberServices, setJobberServices] = useState<Service[]>([])

  useEffect(() => {
    const loadCompletedServices = async () => {
      try {
        if (params.id) {
          const services = await servicesApi.getPublicUserCompletedServices(
            params.id
          )
          const completed = services.filter(
            (s) => s.status === StatusType.COMPLETED
          )
          setJobberServices(completed)
        } else {
          const services = await servicesApi.getMyServices()
          const completed = services.filter(
            (service) => service.status === StatusType.COMPLETED
          )
          setJobberServices(completed)
        }
      } catch {
        setJobberServices([])
      }
    }

    void loadCompletedServices()
  }, [params.id])

  return (
    <Card className="border-2 border-[#f7be16]/20 shadow-md relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Award className="w-32 h-32 text-[#f7be16]" />
      </div>

      <JobberServicesCardHeader />
      <JobberServicesCardContent
        jobberServices={jobberServices}
        isPublic={isPublic}
      />
    </Card>
  )
}

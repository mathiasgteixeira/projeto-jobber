'use client'

import {
  BackButton,
  Service,
  ServiceRole,
  servicesApi
} from '@/features/services'
import { ServiceTrackingContent } from '@/features/services/components'
import { useAuthContext } from '@/features/auth'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

export default function ServiceTrackingPage() {
  const { id } = useParams()
  const { user } = useAuthContext()
  const [service, setService] = useState<Service | null>(null)

  useEffect(() => {
    const fetchService = async () => {
      const service = await servicesApi.getServiceById(id as string)
      setService(service)
    }
    fetchService()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!service) return null

  const role =
    service.creatorId === user?.id ? ServiceRole.CREATOR : ServiceRole.JOBBER

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <BackButton />
      </div>

      <main className="container mx-auto px-4 max-w-7xl">
        <ServiceTrackingContent service={service} role={role} />
      </main>
    </div>
  )
}

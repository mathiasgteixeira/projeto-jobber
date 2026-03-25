'use client'

import { usersService } from '@/features/auth/api'
import type { UserType } from '@/features/auth/types/auth.types'
import { candidatureApi } from '@/features/candidature/api/candidature.client'
import { CandidatureStatus } from '@/features/candidature/api/candidature-api.types'
import { ServiceSummaryCard } from '@/features/checkout/components/summary-card/summary-card'
import { API_ERROR_MESSAGES, servicesApi } from '@/features/services/api'
import { StatusType } from '@/features/services/enums'
import type { Service } from '@/features/services/types/service.types'
import { Loader2 } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { CheckoutSuccessPageContent } from '@/features/checkout/components'

export default function CheckoutSuccessPage() {
  const router = useRouter()

  const searchParams = useSearchParams()
  const serviceId = searchParams.get('serviceId')

  const [service, setService] = useState<Service | null>(null)
  const [selectedCandidate, setSelectedCandidate] = useState<UserType | null>(
    null
  )
  const [proposedPrice, setProposedPrice] = useState<number | undefined>()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!serviceId) {
      toast.error('Serviço não informado.')
      router.replace('/services')
      return
    }

    const sid = serviceId
    let cancelled = false
    async function load() {
      try {
        const [serviceData, candidaturesData] = await Promise.all([
          servicesApi.getServiceById(sid),
          candidatureApi.listCandidaturesByServiceId(sid)
        ])
        const accepted = candidaturesData.find(
          (c) => c.status === CandidatureStatus.SELECTED
        )
        if (!accepted) {
          if (!cancelled) {
            setService(serviceData)
            setIsLoading(false)
          }
          return
        }
        const candidateData = await usersService.getUserById(accepted.userId)
        if (!cancelled) {
          setService(serviceData)
          setSelectedCandidate(candidateData)
          setProposedPrice(accepted.proposedPrice)
          setIsLoading(false)
        }
      } catch {
        if (!cancelled) {
          toast.error(API_ERROR_MESSAGES.GET_SERVICE)
          router.replace('/services')
        }
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [serviceId, router])

  const onGoToTracking = () => {
    if (service?.id) router.push(`/services/${service.id}/tracking`)
  }

  if (isLoading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#0d4a5f]" />
      </div>
    )

  if (!service || !selectedCandidate) return null

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <CheckoutSuccessPageContent
            selectedCandidate={selectedCandidate}
            onGoToTracking={onGoToTracking}
          />

          <div className="lg:col-span-2 animate-in fade-in slide-in-from-right duration-700">
            <ServiceSummaryCard
              service={{
                ...service,
                status: StatusType.IN_PROGRESS
              }}
              selectedCandidate={selectedCandidate}
              proposedPrice={proposedPrice}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

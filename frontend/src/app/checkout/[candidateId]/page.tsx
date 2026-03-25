'use client'

import { CheckoutContent } from '@/features/checkout'
import { useParams, useSearchParams } from 'next/navigation'
import { usersService } from '@/features/auth/api'
import { candidatureApi } from '@/features/candidature/api/candidature.client'
import { API_ERROR_MESSAGES, servicesApi } from '@/features/services/api'
import { useEffect, useState } from 'react'
import { Service } from '@/features/services/types'
import { UserType } from '@/features/auth/types'
import type { CandidatureApi } from '@/features/candidature/api/candidature-api.types'
import { toast } from 'sonner'

export default function CheckoutPage() {
  const params = useParams<{ candidateId: string }>()
  const searchParams = useSearchParams()

  const [candidate, setCandidate] = useState<UserType | null>(null)
  const [service, setService] = useState<Service | null>(null)
  const [candidature, setCandidature] = useState<CandidatureApi | null>(null)

  const candidateId = params.candidateId
  const serviceId = searchParams.get('serviceId')

  useEffect(() => {
    if (!candidateId || !serviceId) return
    const sid = serviceId

    let cancelled = false
    async function load() {
      try {
        const [candidateData, serviceData, candidaturesData] =
          await Promise.all([
            usersService.getUserById(candidateId),
            servicesApi.getServiceById(sid),
            candidatureApi.listCandidaturesByServiceId(sid)
          ])
        if (!cancelled) {
          setCandidate(candidateData)
          setService(serviceData)
          const acceptedCandidature = candidaturesData.find(
            (c) => c.userId === candidateId
          )
          setCandidature(acceptedCandidature ?? null)
        }
      } catch (error) {
        if (!cancelled) {
          toast.error(
            error instanceof Error
              ? error.message
              : API_ERROR_MESSAGES.GET_SERVICE
          )
        }
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [candidateId, serviceId])

  return (
    <CheckoutContent
      candidate={candidate}
      service={service}
      candidature={candidature}
    />
  )
}

import { useEffect, useState } from 'react'
import {
  servicesApi,
  API_ERROR_MESSAGES,
  type Service
} from '@/features/services'

interface UseServiceDetailResult {
  service: Service | null
  serviceLoading: boolean
  serviceError: string | null
  reloadService: () => Promise<void>
  setService: React.Dispatch<React.SetStateAction<Service | null>>
}

export function useServiceDetail(serviceId: string): UseServiceDetailResult {
  const [service, setService] = useState<Service | null>(null)
  const [serviceLoading, setServiceLoading] = useState(true)
  const [serviceError, setServiceError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        setServiceError(null)
        const data = await servicesApi.getServiceById(serviceId)

        if (!cancelled) {
          setService(data)
        }
      } catch (err) {
        if (!cancelled) {
          setServiceError(
            err instanceof Error ? err.message : API_ERROR_MESSAGES.GET_SERVICE
          )
        }
      } finally {
        if (!cancelled) {
          setServiceLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [serviceId])

  const reloadService = async () => {
    try {
      setServiceError(null)
      const data = await servicesApi.getServiceById(serviceId)
      setService(data)
    } catch (err) {
      setServiceError(
        err instanceof Error ? err.message : API_ERROR_MESSAGES.GET_SERVICE
      )
    }
  }

  return {
    service,
    serviceLoading,
    serviceError,
    reloadService,
    setService
  }
}

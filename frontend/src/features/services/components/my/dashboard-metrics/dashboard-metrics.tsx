'use client'

import { Briefcase, CheckCircle, Layers } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  getMyServicesMetrics,
  API_ERROR_MESSAGES
} from '@/features/services/api'
import type { MyServicesMetrics } from '@/features/services/types'
import { DashboardMetricCard } from './card'

export function DashboardMetrics() {
  const [metrics, setMetrics] = useState<MyServicesMetrics | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getMyServicesMetrics()
      .then(setMetrics)
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : API_ERROR_MESSAGES.GET_MY_METRICS
        )
      )
  }, [])

  if (error)
    return (
      <p className="text-destructive text-sm mb-8" role="alert">
        {error}
      </p>
    )

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <DashboardMetricCard
        icon={<Briefcase className="w-6 h-6 text-primary" />}
        title="Serviços Criados"
        value={metrics?.created ?? 0}
      />

      <DashboardMetricCard
        icon={<Layers className="w-6 h-6 text-blue-600" />}
        title="Em Andamento"
        value={metrics?.inProgress ?? 0}
      />

      <DashboardMetricCard
        icon={<CheckCircle className="w-6 h-6 text-green-600" />}
        title="Concluído"
        value={metrics?.completed ?? 0}
      />
    </div>
  )
}

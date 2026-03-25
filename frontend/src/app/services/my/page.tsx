'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  MyServicesHeader,
  DashboardMetrics,
  TabSection,
  TabValue,
  ServiceStatusFilter,
  servicesApi,
  SERVICE_STATUS_FILTER_ALL,
  type MyService
} from '@/features/services'
import { StatusType, OnViewDetailsParams } from '@/features/services'

export default function MyServices() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabValue>(TabValue.CREATED)
  const [statusFilter, setStatusFilter] = useState<ServiceStatusFilter>(
    SERVICE_STATUS_FILTER_ALL
  )
  const [services, setServices] = useState<MyService[]>([])

  useEffect(() => {
    servicesApi
      .getMyServices()
      .then(setServices)
      .catch(() => setServices([]))
  }, [])

  const handleViewDetails = (params: OnViewDetailsParams) => {
    const { id, status, isRejected } = params

    const baseUrl = `/services/${id}`

    const shouldRedirectToTracking =
      !isRejected &&
      (status === StatusType.IN_PROGRESS ||
        status === StatusType.WAITING_APPROVAL)

    if (shouldRedirectToTracking) router.push(`${baseUrl}/tracking`)
    else router.push(baseUrl)
  }

  const handleCreateService = () => {
    router.push('/services')
  }

  return (
    <div className="min-h-screen bg-muted/20 pb-20 md:pb-8">
      <div className="container mx-auto px-4 py-8">
        <MyServicesHeader />
        <DashboardMetrics />
        <TabSection
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          services={services}
          onViewDetails={handleViewDetails}
          onCreateService={handleCreateService}
        />
      </div>
    </div>
  )
}

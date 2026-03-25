'use client'

import { useEffect, useState } from 'react'
import {
  ServiceCard,
  servicesApi,
  StatusType,
  type Service
} from '@/features/services'

import { useProtectedAction } from '@/features/landing/hooks'
import { ActionLabel } from '@/features/landing/types'

const EXIBED_SERVICES = 3

export function AvailableServices() {
  const [services, setServices] = useState<Service[]>([])
  const handleProtectedAction = useProtectedAction()

  useEffect(() => {
    const filterServices = (services: Service[]) =>
      services
        .filter((service) => service.status === StatusType.OPEN)
        .slice(0, EXIBED_SERVICES)

    function getServices() {
      servicesApi
        .getServices()
        .then((data) => setServices(filterServices(data)))
        .catch(() => setServices([]))
    }

    getServices()
  }, [])

  return (
    <section className="bg-white w-full py-20 px-4 flex justify-center">
      <div className="w-full max-w-6xl flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="text-[#1A1A1A] text-2xl md:text-4xl font-bold mb-4">
            Serviços disponíveis agora
          </h2>
          <p className="text-gray-500 font-normal text-lg">
            Comece a trabalhar hoje mesmo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onViewDetails={() =>
                handleProtectedAction({
                  actionLabel: ActionLabel.VIEW_SERVICE_DETAILS
                })
              }
            />
          ))}
        </div>

        <button
          type="button"
          className="bg-[#0D4A5F] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#0D4A5F]/90 transition-colors duration-300 flex items-center gap-2"
          onClick={() =>
            handleProtectedAction({ actionLabel: ActionLabel.SEE_ALL_SERVICES })
          }
        >
          Ver todos os serviços
          <span>→</span>
        </button>
      </div>
    </section>
  )
}

'use client'

import { TabsContent as UITabsContent } from '@/shared/components/ui/tabs'
import { MyServiceCard } from './my-service-card'
import { EmptyState } from './empty-state'
import { filterByTabAndStatus, getEmptyMessage } from './utils'
import { User, Briefcase, Plus, XCircle } from 'lucide-react'
import type { MyService, OnViewDetailsParams } from '@/features/services/types'
import { ServiceStatusFilter, TabValue } from '../constants'

const TAB_CONTENT_CLASS = 'space-y-6 animate-in fade-in duration-300'
const GRID_CLASS = 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
const ICON_CLASS = 'w-8 h-8 text-muted-foreground'

type MyServicesTabsContentProps = {
  services: MyService[]
  statusFilter: ServiceStatusFilter
  onViewDetails: ({ id, status }: OnViewDetailsParams) => void
  setActiveTab: (tab: TabValue) => void
  onCreateService?: () => void
}

export function MyServicesTabsContent(props: MyServicesTabsContentProps) {
  const {
    services,
    statusFilter,
    onViewDetails,
    setActiveTab,
    onCreateService
  } = props

  const created = filterByTabAndStatus(services, TabValue.CREATED, statusFilter)
  const participating = filterByTabAndStatus(
    services,
    TabValue.PARTICIPATING,
    statusFilter
  )
  const rejected = filterByTabAndStatus(
    services,
    TabValue.REJECTED,
    statusFilter
  )

  return (
    <>
      <UITabsContent value={TabValue.CREATED} className={TAB_CONTENT_CLASS}>
        {created.length > 0 ? (
          <div className={GRID_CLASS}>
            {created.map((service) => (
              <MyServiceCard
                key={service.id}
                service={service}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Briefcase className={ICON_CLASS} />}
            title="Nenhum serviço encontrado"
            message={getEmptyMessage(TabValue.CREATED, statusFilter)}
            buttonLabel={
              onCreateService ? 'Criar primeiro serviço' : 'Ver participando'
            }
            buttonIcon={
              onCreateService ? <Plus className="w-4 h-4 mr-2" /> : undefined
            }
            onButtonClick={
              onCreateService ?? (() => setActiveTab(TabValue.PARTICIPATING))
            }
            buttonVariant={onCreateService ? 'default' : 'outline'}
          />
        )}
      </UITabsContent>

      <UITabsContent
        value={TabValue.PARTICIPATING}
        className={TAB_CONTENT_CLASS}
      >
        {participating.length > 0 ? (
          <div className={GRID_CLASS}>
            {participating.map((service) => (
              <MyServiceCard
                key={service.id}
                service={service}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<User className={ICON_CLASS} />}
            title="Nenhum serviço encontrado"
            message={getEmptyMessage(TabValue.PARTICIPATING, statusFilter)}
            buttonLabel="Ver criados por mim"
            onButtonClick={() => setActiveTab(TabValue.CREATED)}
            buttonVariant="outline"
          />
        )}
      </UITabsContent>

      <UITabsContent value={TabValue.REJECTED} className={TAB_CONTENT_CLASS}>
        {rejected.length > 0 ? (
          <div className={GRID_CLASS}>
            {rejected.map((service) => (
              <MyServiceCard
                key={service.id}
                service={service}
                onViewDetails={onViewDetails}
                isRejected
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<XCircle className={ICON_CLASS} />}
            title="Nenhuma candidatura rejeitada"
            message={getEmptyMessage(TabValue.REJECTED, statusFilter)}
            buttonLabel="Ver serviços disponíveis"
            onButtonClick={
              onCreateService ?? (() => setActiveTab(TabValue.CREATED))
            }
            buttonVariant="outline"
          />
        )}
      </UITabsContent>
    </>
  )
}

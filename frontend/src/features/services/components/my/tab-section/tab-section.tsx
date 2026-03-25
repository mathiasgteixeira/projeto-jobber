import { Tabs, TabsTrigger, TabsList } from '@/shared/components/ui/tabs'
import { StatusFilter, ServiceStatusFilter } from './status-filter'
import { MyServicesTabsContent } from './tabs-content'
import { filterByTabAndStatus } from './tabs-content/utils'
import type { MyService, OnViewDetailsParams } from '@/features/services/types'
import { TabValue } from './constants'

type TabSectionProps = {
  activeTab: TabValue
  setActiveTab: (tab: TabValue) => void
  statusFilter: ServiceStatusFilter
  setStatusFilter: (status: ServiceStatusFilter) => void
  services: MyService[]
  onViewDetails: ({ id, status }: OnViewDetailsParams) => void
  onCreateService?: () => void
}

export function TabSection(props: TabSectionProps) {
  const {
    activeTab,
    setActiveTab,
    statusFilter,
    setStatusFilter,
    services,
    onViewDetails,
    onCreateService
  } = props

  const createdServices = filterByTabAndStatus(
    services,
    TabValue.CREATED,
    statusFilter
  )
  const participatingServices = filterByTabAndStatus(
    services,
    TabValue.PARTICIPATING,
    statusFilter
  )
  const rejectedServices = filterByTabAndStatus(
    services,
    TabValue.REJECTED,
    statusFilter
  )

  const renderServicesCount = (quantity: number) => {
    if (!quantity) return null
    return (
      <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-primary/15 text-primary">
        {quantity}
      </span>
    )
  }

  return (
    <Tabs
      value={activeTab}
      onValueChange={(v) => setActiveTab(v as TabValue)}
      className="space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <TabsList className="grid w-full sm:w-[500px] grid-cols-3">
          <TabsTrigger value={TabValue.CREATED}>
            <span className="truncate">Criados por mim</span>
            {renderServicesCount(createdServices.length)}
          </TabsTrigger>

          <TabsTrigger value={TabValue.PARTICIPATING}>
            <span className="truncate">Participando</span>
            {renderServicesCount(participatingServices.length)}
          </TabsTrigger>

          <TabsTrigger value={TabValue.REJECTED}>
            <span className="truncate">Rejeitados</span>
            {renderServicesCount(rejectedServices.length)}
          </TabsTrigger>
        </TabsList>

        <StatusFilter value={statusFilter} onChange={setStatusFilter} />
      </div>

      <MyServicesTabsContent
        services={services}
        statusFilter={statusFilter}
        onViewDetails={onViewDetails}
        setActiveTab={setActiveTab}
        onCreateService={onCreateService}
      />
    </Tabs>
  )
}

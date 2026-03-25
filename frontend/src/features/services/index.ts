/**
 * API pública da feature Services
 */

// API
export {
  servicesApi,
  ApiError,
  API_ERROR_MESSAGES,
  typeServicesService
} from './api'
export type {
  ListServicesParams,
  CreateServiceRequest,
  CreateServiceAddressRequest,
  ApiValidationDetail,
  TypeServiceItem,
  TypeServiceOption
} from './api'

// Types de Domínio
export type {
  Service,
  MyService,
  MyServicesMetrics,
  ServiceCreator,
  ServiceAddress,
  ServiceCandidature,
  ServiceCandidatureUser,
  OnViewDetailsParams
} from './types'

// Enums
export {
  CandidatureStatus,
  StatusType,
  SERVICE_STATUS_FILTER_ALL,
  ServiceRole
} from './enums'

// Constants
export {
  StatusTypeLabel,
  getStatusBadgeClassName,
  ServiceTypeLabel,
  ServiceType
} from './constants'

// Lib (Filtros)
export type { Filters } from './lib'
export {
  DEFAULT_FILTERS,
  FilterLoadingSource,
  LABEL_ALL_SERVICES,
  DeadlineFilter,
  DeadlineFilterLabel,
  PriceRange,
  filtersToApiParams
} from './lib'

// Componentes
export {
  CreateServiceModal,
  FilterSidebar,
  ServiceCard,
  BackButton,
  Header,
  Description,
  Candidates,
  PriceCard,
  ContractorInfo,
  SafetyTips,
  MyServicesHeader,
  DashboardMetrics,
  TabSection,
  TabValue,
  EmptySearch,
  EmptyFilter,
  HeaderServicesPage
} from './components'
export type { ServiceStatusFilter } from './components'

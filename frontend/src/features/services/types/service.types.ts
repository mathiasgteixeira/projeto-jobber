import type { TypeServiceItem } from '../api/type-services'
import type { CandidatureStatus, ServiceRole, StatusType } from '../enums'

export type ServiceCreator = {
  id: string
  name: string
  avatarUrl: string | null
  createdAt?: string
  _count?: { servicesCreated: number }
  avg_rating?: number
  rating_count?: number
}

export type ServiceAddress = {
  id: string
  country: string
  cep: string
  number: number
  publicPlace: string
  complement: string | null
  district: string
  city: string
  state: string
}

export type ServiceCandidatureUser = {
  id: string
  name: string
  avatarUrl: string | null
  avg_rating?: number
  rating_count?: number
}

export type ServiceCandidature = {
  id: string
  status: CandidatureStatus
  proposedPrice: number
  proposedCompletionDate: string
  userId: string
  serviceId: string
  createdAt: string
  updatedAt: string
  user?: ServiceCandidatureUser
}

export type ServiceSelectedUser = {
  id: string
  name: string
  avatarUrl: string | null
}

export type ServiceReviewTag = {
  id: string
  name: string
  label: string
  role: string
}

export type ServiceReview = {
  id: string
  reviewerId: string
  serviceId: string
  stars: number
  createdAt: string
  updatedAt: string
  reviewer: { id: string; name: string; avatarUrl: string | null }
  tags: ServiceReviewTag[]
}

export type Service = {
  id: string
  title: string
  description: string
  status: StatusType
  price: string
  startDate: string
  endDate: string | null
  isRemote?: boolean
  creatorId: string
  typeServiceId: string
  selectedUserId: string | null
  completedAt: string | null
  createdAt: string
  updatedAt: string
  creator: ServiceCreator
  selectedUser?: ServiceSelectedUser | null
  typeService: TypeServiceItem
  address: ServiceAddress | null
  candidatures: ServiceCandidature[]
  reviews?: ServiceReview[]
}

export type MyService = Service & {
  myRole: ServiceRole
}

export type MyServicesMetrics = {
  created: number
  inProgress: number
  completed: number
}

export enum ModalMode {
  CREATE = 'create',
  EDIT = 'edit'
}

export type OnViewDetailsParams = {
  id: string
  status?: StatusType
  isRejected?: boolean
}

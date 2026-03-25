import type { StatusType } from '../enums'

export type ListServicesParams = {
  search?: string
  status?: StatusType
  typeServiceId?: string
  state?: string
  isRemote?: boolean
  price?: { gte?: number; lte?: number }
  endDate?: { lte?: string }
  page?: number
  limit?: number
}

export type CreateServiceRequest = {
  title: string
  description: string
  price: number
  startDate: string
  endDate?: string | null
  typeServiceId: string
  isRemote: boolean
}

export type UpdateServiceRequest = Partial<CreateServiceRequest>

export type CreateServiceAddressRequest = {
  serviceId: string
  cep: string
  number: number
  publicPlace: string
  complement?: string | null
  district: string
  city: string
  state: string
  country?: string
}

import type { MyService, MyServicesMetrics, Service } from '../../types'
import type { ApiValidationDetail } from '../api-error'

export type ApiServiceResponse = {
  success: boolean
  data: Service | Service[] | null
  message: string
}

export type ApiMyServicesResponse = {
  success: boolean
  data: MyService[] | null
  message: string
}

export type ApiErrorResponse = {
  success: boolean
  message: string
  data?: ApiValidationDetail[] | null
}

export type ApiMetricsResponse = {
  success: boolean
  data: MyServicesMetrics | null
  message: string
}

import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import { API_ERROR_MESSAGES } from './services.constants'
import type { MyServicesMetrics } from '../types'
import { ApiError } from './api-error'
import type { ApiMetricsResponse } from './internal/responses'

export type PublicUserServicesMetrics = { completed: number }

export const getMyServicesMetrics = async (): Promise<MyServicesMetrics> => {
  const response = await fetch(`${BASE_URL}/v1/service/user/me/metrics`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS,
    cache: 'no-store'
  })

  const json: ApiMetricsResponse = await response.json()

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.GET_MY_METRICS),
      response.status
    )
  }

  const data = json.data
  if (!data) return { created: 0, inProgress: 0, completed: 0 }
  return data
}

export const getPublicUserServicesMetrics = async (
  userId: string
): Promise<PublicUserServicesMetrics> => {
  const response = await fetch(
    `${BASE_URL}/v1/service/user/${userId}/metrics`,
    { method: Methods.GET, headers: HEADERS, cache: 'no-store' }
  )
  const json = (await response.json()) as {
    data?: PublicUserServicesMetrics
    error?: string
  }
  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.GET_MY_METRICS),
      response.status
    )
  }
  const data = json.data
  if (!data) return { completed: 0 }
  return data
}

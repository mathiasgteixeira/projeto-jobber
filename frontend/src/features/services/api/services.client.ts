import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import { API_ERROR_MESSAGES } from './services.constants'
import type { MyService, Service } from '../types'
import { ApiError } from './api-error'
import type {
  CreateServiceAddressRequest,
  CreateServiceRequest,
  ListServicesParams,
  UpdateServiceRequest
} from './services-api.types'
import type {
  ApiMyServicesResponse,
  ApiErrorResponse,
  ApiServiceResponse
} from './internal/responses'

const getPublicUserCompletedServices = async (
  userId: string
): Promise<MyService[]> => {
  const response = await fetch(
    `${BASE_URL}/v1/service/user/${userId}/completed`,
    { method: Methods.GET, headers: HEADERS, credentials: CREDENTIALS }
  )
  const json = (await response.json()) as ApiMyServicesResponse
  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.GET_MY_SERVICES),
      response.status
    )
  }
  const data = json.data
  if (!Array.isArray(data)) return []
  return data as MyService[]
}

function buildServicesQueryString(params?: ListServicesParams): string {
  if (!params) return ''

  const search = new URLSearchParams()

  if (params.search) search.set('search', params.search)
  if (params.status) search.set('status', params.status)
  if (params.typeServiceId) search.set('typeServiceId', params.typeServiceId)
  if (params.state) search.set('state', params.state)
  if (params.isRemote !== undefined)
    search.set('isRemote', String(params.isRemote))

  if (params.page) search.set('page', String(params.page))
  if (params.limit) search.set('limit', String(params.limit))

  if (params.price) {
    if (params.price.gte) search.set('price[gte]', String(params.price.gte))
    if (params.price.lte) search.set('price[lte]', String(params.price.lte))
  }

  if (params.endDate?.lte) search.set('endDate[lte]', params.endDate.lte)

  const qs = search.toString()
  return qs ? `?${qs}` : ''
}

const getServices = async (
  filters?: ListServicesParams
): Promise<Service[]> => {
  const query = buildServicesQueryString(filters)
  const response = await fetch(`${BASE_URL}/v1/service${query}`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const json: ApiServiceResponse = await response.json()

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.GET_SERVICES),
      response.status
    )
  }

  const data = json.data
  if (!Array.isArray(data)) return []
  return data
}

const getMyServices = async (): Promise<MyService[]> => {
  const response = await fetch(`${BASE_URL}/v1/service/user/me`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS,
    cache: 'no-store'
  })

  const json: ApiMyServicesResponse = await response.json()

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.GET_MY_SERVICES),
      response.status
    )
  }

  const data = json.data
  if (!Array.isArray(data)) return []
  return data
}

const getServiceById = async (id: string): Promise<Service | null> => {
  const response = await fetch(`${BASE_URL}/v1/service/${id}`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const json: ApiServiceResponse = await response.json()

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.GET_SERVICE),
      response.status
    )
  }

  const data = json.data
  return data && !Array.isArray(data) ? (data as Service) : null
}

const createService = async (
  payload: CreateServiceRequest
): Promise<Service> => {
  const response = await fetch(`${BASE_URL}/v1/service`, {
    method: Methods.POST,
    headers: {
      ...HEADERS,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    credentials: CREDENTIALS
  })

  const json = (await response.json()) as ApiServiceResponse & ApiErrorResponse

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.CREATE_SERVICE),
      response.status,
      Array.isArray(json.data) ? json.data : undefined
    )
  }

  const data = json.data
  if (data == null || typeof data !== 'object' || !('id' in data)) {
    throw new ApiError(API_ERROR_MESSAGES.CREATE_SERVICE_NO_RESPONSE)
  }

  return data as Service
}

const updateService = async (
  id: string,
  payload: UpdateServiceRequest
): Promise<Service> => {
  const response = await fetch(`${BASE_URL}/v1/service/${id}`, {
    method: Methods.PUT,
    headers: {
      ...HEADERS,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    credentials: CREDENTIALS
  })

  const json = (await response.json()) as ApiServiceResponse & ApiErrorResponse

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.UPDATE_SERVICE),
      response.status,
      Array.isArray(json.data) ? json.data : undefined
    )
  }

  const data = json.data
  if (data == null || typeof data !== 'object' || !('id' in data)) {
    throw new ApiError(API_ERROR_MESSAGES.UPDATE_SERVICE_NO_RESPONSE)
  }

  return data as Service
}

const createServiceAddress = async (
  payload: CreateServiceAddressRequest
): Promise<unknown> => {
  const response = await fetch(`${BASE_URL}/v1/service/address`, {
    method: Methods.POST,
    headers: {
      ...HEADERS,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    credentials: CREDENTIALS
  })

  const json = (await response.json()) as ApiErrorResponse & { data?: unknown }

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(
        response.status,
        API_ERROR_MESSAGES.CREATE_SERVICE_ADDRESS
      ),
      response.status
    )
  }

  return json.data
}

const generateAIJobDescription = async (
  prompt: string,
  options?: { maxTokens?: number }
): Promise<string> => {
  const payload = {
    text: prompt,
    ...(typeof options?.maxTokens === 'number' && {
      maxTokens: options.maxTokens
    })
  }

  const response = await fetch(`${BASE_URL}/v1/ai/service-description`, {
    method: Methods.POST,
    headers: { ...HEADERS, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    credentials: CREDENTIALS
  })

  const json = (await response.json()) as {
    data?: { description?: string } | ApiErrorResponse['data']
  }

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(
        response.status,
        API_ERROR_MESSAGES.GENERATE_AI_DESCRIPTION
      ),
      response.status
    )
  }

  if (
    !json.data ||
    Array.isArray(json.data) ||
    typeof json.data.description !== 'string'
  ) {
    throw new ApiError(API_ERROR_MESSAGES.GENERATE_AI_INVALID_RESPONSE)
  }

  return json.data.description
}

const confirmFinishService = async (id: string): Promise<Service> => {
  const response = await fetch(`${BASE_URL}/v1/service/${id}/confirm-finish`, {
    method: Methods.PATCH,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const json = (await response.json()) as ApiServiceResponse & ApiErrorResponse

  if (!response.ok)
    throw new ApiError(
      getHttpErrorMessage(
        response.status,
        API_ERROR_MESSAGES.CONFIRM_FINISH_SERVICE
      ),
      response.status
    )

  if (!json.data || typeof json.data !== 'object')
    throw new ApiError(
      API_ERROR_MESSAGES.CONFIRM_FINISH_SERVICE,
      response.status
    )

  return json.data as Service
}

export const servicesApi = {
  getServices,
  getMyServices,
  getServiceById,
  getPublicUserCompletedServices,
  createService,
  updateService,
  createServiceAddress,
  generateAIJobDescription,
  confirmFinishService
}

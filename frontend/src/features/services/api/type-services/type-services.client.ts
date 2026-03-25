import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import { API_ERROR_MESSAGES } from '../services.constants'
import { ApiError } from '../api-error'
import type { ApiListResponse, TypeServiceItem } from './type-services.types'

const getTypeServices = async (): Promise<TypeServiceItem[]> => {
  const response = await fetch(`${BASE_URL}/v1/type-services`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const json: ApiListResponse = await response.json()

  if (!response.ok)
    throw new ApiError(
      getHttpErrorMessage(
        response.status,
        API_ERROR_MESSAGES.GET_TYPE_SERVICES
      ),
      response.status
    )

  return json.data ?? []
}

export const typeServicesService = {
  getTypeServices
}

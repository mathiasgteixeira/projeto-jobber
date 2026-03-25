import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import { ApiError } from '@/features/services/api/api-error'
import { CANDIDATURE_API_ERROR_MESSAGES } from './candidature.constants'
import type {
  CreateCandidatureRequest,
  CandidatureApi,
  ApiCandidatureResponse,
  ApiCandidatureListResponse,
  UpdateCandidatureStatusRequest,
  UpdateCandidatureProposalRequest
} from './candidature-api.types'
import { StatusCodes } from 'http-status-codes'

const getCandidatureById = async (id: string): Promise<CandidatureApi> => {
  const response = await fetch(`${BASE_URL}/v1/candidatures/${id}`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const json: ApiCandidatureResponse = await response.json()

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, CANDIDATURE_API_ERROR_MESSAGES.GET),
      response.status
    )
  }

  const { data } = json
  if (!data || typeof data !== 'object') {
    throw new ApiError(CANDIDATURE_API_ERROR_MESSAGES.GET, response.status)
  }
  return data as CandidatureApi
}

const listCandidaturesByServiceId = async (
  serviceId: string,
  params?: { status?: string }
): Promise<CandidatureApi[]> => {
  const query = params?.status
    ? `?status=${encodeURIComponent(params.status)}`
    : ''
  const response = await fetch(
    `${BASE_URL}/v1/service/${serviceId}/candidatures${query}`,
    {
      method: Methods.GET,
      headers: HEADERS,
      credentials: CREDENTIALS
    }
  )

  const json: ApiCandidatureListResponse = await response.json()

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(response.status, CANDIDATURE_API_ERROR_MESSAGES.LIST),
      response.status
    )
  }

  const { data } = json
  if (!Array.isArray(data)) return []
  return data
}

const updateCandidatureStatus = async (
  id: string,
  payload: UpdateCandidatureStatusRequest
): Promise<CandidatureApi> => {
  const response = await fetch(`${BASE_URL}/v1/candidatures/${id}`, {
    method: Methods.PATCH,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify(payload)
  })

  const json: ApiCandidatureResponse = await response.json()

  const getErrorMessage = () => {
    if (response.status === StatusCodes.CONFLICT) {
      return 'Já existe uma candidatura selecionada para este serviço.'
    }
    return getHttpErrorMessage(
      response.status,
      CANDIDATURE_API_ERROR_MESSAGES.UPDATE_STATUS
    )
  }
  if (!response.ok) {
    throw new ApiError(getErrorMessage(), response.status)
  }

  const { data } = json
  if (!data || typeof data !== 'object') {
    throw new ApiError(
      CANDIDATURE_API_ERROR_MESSAGES.UPDATE_STATUS,
      response.status
    )
  }
  return data as CandidatureApi
}

const updateCandidatureProposal = async (
  id: string,
  payload: UpdateCandidatureProposalRequest
): Promise<CandidatureApi> => {
  const response = await fetch(`${BASE_URL}/v1/candidatures/${id}`, {
    method: Methods.PATCH,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify({
      proposedPrice: payload.proposedPrice,
      proposedCompletionDate: payload.proposedCompletionDate ?? null
    })
  })

  const text = await response.text()
  const json: ApiCandidatureResponse = text ? JSON.parse(text) : {}

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(
        response.status,
        CANDIDATURE_API_ERROR_MESSAGES.UPDATE_PROPOSAL
      ),
      response.status
    )
  }

  const { data } = json
  if (data && typeof data === 'object') return data as CandidatureApi
  return (json.data ?? {}) as CandidatureApi
}

const createCandidature = async (
  payload: CreateCandidatureRequest
): Promise<CandidatureApi> => {
  const response = await fetch(`${BASE_URL}/v1/candidatures`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify(payload)
  })

  const text = await response.text()
  const json: ApiCandidatureResponse = text ? JSON.parse(text) : {}

  const getErrorMessage = () => {
    if (response.status === StatusCodes.CONFLICT) {
      return CANDIDATURE_API_ERROR_MESSAGES.CONFLICT
    }
    return getHttpErrorMessage(
      response.status,
      CANDIDATURE_API_ERROR_MESSAGES.CREATE
    )
  }
  if (!response.ok) throw new ApiError(getErrorMessage(), response.status)

  const { data } = json
  if (data && typeof data === 'object') return data as CandidatureApi

  if (!text) {
    return {} as CandidatureApi
  }
  throw new ApiError(CANDIDATURE_API_ERROR_MESSAGES.CREATE, response.status)
}

const cancelCandidature = async (id: string): Promise<CandidatureApi> => {
  const response = await fetch(`${BASE_URL}/v1/candidatures/${id}`, {
    method: Methods.DELETE,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const text = await response.text()
  const json: ApiCandidatureResponse = text ? JSON.parse(text) : {}

  if (!response.ok) {
    throw new ApiError(
      getHttpErrorMessage(
        response.status,
        CANDIDATURE_API_ERROR_MESSAGES.CANCEL
      ),
      response.status
    )
  }

  return (json.data ?? {}) as CandidatureApi
}

export const candidatureApi = {
  createCandidature,
  getCandidatureById,
  listCandidaturesByServiceId,
  updateCandidatureStatus,
  updateCandidatureProposal,
  cancelCandidature
}

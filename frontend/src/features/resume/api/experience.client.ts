import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import { EXPERIENCE_ERROR_MESSAGES } from '@/features/profile/api/constants'
import type {
  ExperienceFromApi,
  CreateExperiencePayload,
  UpdateExperiencePayload
} from './experience.types'

export async function getExperiences(): Promise<ExperienceFromApi[]> {
  const response = await fetch(`${BASE_URL}/v1/experiences`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  if (response.status === 401) return []

  const json = await response.json()
  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, EXPERIENCE_ERROR_MESSAGES.LIST)
    )

  const data = json?.data ?? json
  return Array.isArray(data) ? data : []
}

export async function createExperience(
  payload: CreateExperiencePayload
): Promise<ExperienceFromApi> {
  const response = await fetch(`${BASE_URL}/v1/experiences`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify(payload)
  })
  const json = await response.json()
  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, EXPERIENCE_ERROR_MESSAGES.CREATE)
    )

  const data = json?.data ?? json
  return data as ExperienceFromApi
}

export async function updateExperience(
  id: string,
  payload: UpdateExperiencePayload
): Promise<ExperienceFromApi> {
  const response = await fetch(`${BASE_URL}/v1/experiences/${id}`, {
    method: Methods.PATCH,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify(payload)
  })
  const json = await response.json()
  if (!response.ok) {
    throw new Error(
      getHttpErrorMessage(response.status, EXPERIENCE_ERROR_MESSAGES.UPDATE)
    )
  }
  const data = json?.data ?? json
  return data as ExperienceFromApi
}

export async function deleteExperience(id: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/v1/experiences/${id}`, {
    method: Methods.DELETE,
    headers: HEADERS,
    credentials: CREDENTIALS
  })
  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, EXPERIENCE_ERROR_MESSAGES.DELETE)
    )
}

import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import type { ReviewTagFromApi } from './review-tags.types'
import { REVIEW_TAGS_ERROR_MESSAGES } from './constants'

export async function getReviewTags(
  role?: string
): Promise<ReviewTagFromApi[]> {
  const url = new URL(`${BASE_URL}/v1/review-tags`)
  if (role) url.searchParams.set('role', role)

  const response = await fetch(url.toString(), {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const json = await response.json()
  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, REVIEW_TAGS_ERROR_MESSAGES.LIST)
    )

  const data = json?.data ?? json
  return Array.isArray(data) ? data : []
}

export async function getReviewTagById(id: string): Promise<ReviewTagFromApi> {
  const response = await fetch(`${BASE_URL}/v1/review-tags/${id}`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const json = await response.json()
  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, REVIEW_TAGS_ERROR_MESSAGES.BY_ID)
    )

  const data = json?.data ?? json
  return data as ReviewTagFromApi
}

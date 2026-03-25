import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'

export type CreateReviewPayload = {
  serviceId: string
  stars: number
  tagIds: string[]
}

export type ReviewFromApi = {
  id: string
  reviewerId: string
  serviceId: string
  stars: number
  createdAt: string
  updatedAt: string
  reviewer: { id: string; name: string; avatarUrl: string | null }
  service: { id: string; title: string; status: string }
  tags: { id: string; name: string; label: string; role: string }[]
}

export type ListReviewsParams = {
  serviceId?: string
  reviewerId?: string
}

const ERROR_MESSAGES = {
  CREATE: 'Não foi possível enviar a avaliação.',
  LIST: 'Não foi possível carregar as avaliações.'
} as const

export async function createReview(
  payload: CreateReviewPayload
): Promise<ReviewFromApi> {
  const response = await fetch(`${BASE_URL}/v1/reviews`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify(payload)
  })

  const json = await response.json()
  if (!response.ok) {
    throw new Error(getHttpErrorMessage(response.status, ERROR_MESSAGES.CREATE))
  }

  return (json?.data ?? json) as ReviewFromApi
}

export async function getReviews(
  params: ListReviewsParams
): Promise<ReviewFromApi[]> {
  const url = new URL(`${BASE_URL}/v1/reviews`)
  if (params.serviceId) url.searchParams.set('serviceId', params.serviceId)
  if (params.reviewerId) url.searchParams.set('reviewerId', params.reviewerId)

  const response = await fetch(url.toString(), {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const json = await response.json()
  if (!response.ok) {
    throw new Error(getHttpErrorMessage(response.status, ERROR_MESSAGES.LIST))
  }

  const data = json?.data ?? json
  return Array.isArray(data) ? data : []
}

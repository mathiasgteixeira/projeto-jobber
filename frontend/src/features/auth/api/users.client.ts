import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import type {
  RegisterUserDTO,
  UpdateProfileDTO,
  UserType
} from '@/features/auth/types'
import { API_ERROR_MESSAGES } from './auth.constants'
import { RegisterApiError, parseRegisterApiError } from './register-error'

function parseUserFromResponse(data: unknown, fallback: string): UserType {
  const user =
    data !== null && typeof data === 'object'
      ? ((data as { data?: unknown }).data ?? data)
      : null
  if (!user || typeof user !== 'object' || !(user as { email?: unknown }).email)
    throw new Error(fallback)
  return user as UserType
}

const registerUser = async (body: RegisterUserDTO) => {
  const response = await fetch(`${BASE_URL}/v1/users`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify(body)
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const { message, fieldErrors } = parseRegisterApiError(
      response.status,
      data
    )
    throw new RegisterApiError(message, fieldErrors)
  }

  return data
}

const getMe = async (): Promise<UserType | null> => {
  const response = await fetch(`${BASE_URL}/v1/users/me`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  if (response.status === 401 || response.status === 403) return null

  const data = await response.json()
  if (!response.ok) return null

  const user = data?.data ?? data
  if (!user || typeof user !== 'object' || !user.email) return null
  return user as UserType
}

const updateMe = async (body: UpdateProfileDTO): Promise<UserType> => {
  const payload: Record<string, string | null> = {}
  if (!!body.phone) payload.phone = body.phone
  if (!!body.avatarUrl) payload.avatarUrl = body.avatarUrl ?? null
  if (!!body.password && body.password !== '') payload.password = body.password

  if (Object.keys(payload).length === 0)
    throw new Error(API_ERROR_MESSAGES.UPDATE_PROFILE)

  const response = await fetch(`${BASE_URL}/v1/users/me`, {
    method: Methods.PUT,
    headers: { ...HEADERS, 'Content-Type': 'application/json' },
    credentials: CREDENTIALS,
    body: JSON.stringify(payload)
  })

  const data = await response.json()

  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.UPDATE_PROFILE)
    )
  return parseUserFromResponse(data, API_ERROR_MESSAGES.UPDATE_PROFILE)
}

const uploadAvatar = async (file: File): Promise<UserType> => {
  const formData = new FormData()
  formData.append('avatar', file)

  const response = await fetch(`${BASE_URL}/v1/users/me/avatar`, {
    method: Methods.POST,
    credentials: CREDENTIALS,
    body: formData
  })

  const data = await response.json()

  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.UPLOAD_AVATAR)
    )
  return parseUserFromResponse(data, API_ERROR_MESSAGES.UPLOAD_AVATAR)
}

const getUserById = async (id: string): Promise<UserType> => {
  const response = await fetch(`${BASE_URL}/v1/users/${id}`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  const data = await response.json()

  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.GET_USER_BY_ID)
    )
  return parseUserFromResponse(data, API_ERROR_MESSAGES.GET_USER_BY_ID)
}

export type ReviewReceivedFromApi = {
  id: string
  stars: number
  createdAt: string
  reviewerName: string
  tagLabels: string[]
}

const getReviewsReceived = async (
  userId: string
): Promise<ReviewReceivedFromApi[]> => {
  const response = await fetch(`${BASE_URL}/v1/users/${userId}/reviews`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })
  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.GET_USER_BY_ID)
    )
  const data = await response.json()
  return Array.isArray(data) ? data : []
}

export const usersService = {
  registerUser,
  getMe,
  updateMe,
  uploadAvatar,
  getUserById,
  getReviewsReceived
}

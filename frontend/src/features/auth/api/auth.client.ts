import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import { API_ERROR_MESSAGES } from './auth.constants'

const login = async ({
  email,
  password
}: {
  email: string
  password: string
}) => {
  const response = await fetch(`${BASE_URL}/v1/auth/login`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify({ email, password })
  })

  const data = await response.json()

  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.LOGIN)
    )

  const user = data?.data ?? data?.user ?? data
  if (!user || typeof user !== 'object')
    throw new Error(API_ERROR_MESSAGES.LOGIN)

  return user
}

const logout = async () => {
  const response = await fetch(`${BASE_URL}/v1/auth/logout`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS
  })
  if (!response.ok)
    throw new Error(
      getHttpErrorMessage(response.status, API_ERROR_MESSAGES.LOGOUT)
    )
}

export const authService = {
  login,
  logout
}

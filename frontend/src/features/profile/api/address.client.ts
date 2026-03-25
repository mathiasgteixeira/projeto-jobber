import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'
import { ADDRESS_ERROR_MESSAGES } from './constants'

export type UserAddress = {
  id: string
  country: string
  cep: string
  number: number
  publicPlace: string
  complement: string | null
  district: string
  city: string
  state: string
  userId: string
}

export type AddressPayload = {
  cep: string
  number: number
  publicPlace: string
  complement?: string | null
  district: string
  city: string
  state: string
  country?: string
}

export async function getAddress(): Promise<UserAddress | null> {
  const response = await fetch(`${BASE_URL}/v1/address`, {
    method: Methods.GET,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  if (response.status === 401 || response.status === 404) return null

  const json = await response.json()
  if (!response.ok) return null

  const data = json?.data ?? json
  if (!data || typeof data !== 'object' || !data.city) return null
  return data as UserAddress
}

export async function createAddress(
  payload: AddressPayload
): Promise<UserAddress> {
  const response = await fetch(`${BASE_URL}/v1/address`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify(payload)
  })
  const json = await response.json()
  if (!response.ok) {
    throw new Error(
      getHttpErrorMessage(response.status, ADDRESS_ERROR_MESSAGES.CREATE)
    )
  }
  const data = json?.data ?? json
  return data as UserAddress
}

export async function updateAddress(
  payload: Partial<AddressPayload>
): Promise<UserAddress> {
  const response = await fetch(`${BASE_URL}/v1/address`, {
    method: Methods.PUT,
    headers: HEADERS,
    credentials: CREDENTIALS,
    body: JSON.stringify(payload)
  })
  const json = await response.json()
  if (!response.ok) {
    throw new Error(
      getHttpErrorMessage(response.status, ADDRESS_ERROR_MESSAGES.UPDATE)
    )
  }
  const data = json?.data ?? json
  return data as UserAddress
}

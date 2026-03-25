import type {
  AddressPayload,
  UserAddress
} from '@/features/profile/api/address.client'
import type { EditAddressFormValues } from './edit-address-modal'
import { DEFAULT_COUNTRY } from './constants'

export function addressToFormValues(
  address: UserAddress
): EditAddressFormValues {
  return {
    cep: address.cep,
    publicPlace: address.publicPlace,
    number: String(address.number),
    complement: address.complement ?? '',
    district: address.district,
    city: address.city,
    state: address.state
  }
}

export function buildAddressPayload(
  data: EditAddressFormValues
): AddressPayload {
  return {
    cep: data.cep.trim().replace(/\D/g, ''),
    number: Number(data.number) || 0,
    publicPlace: data.publicPlace.trim(),
    complement: data.complement.trim() || null,
    district: data.district.trim(),
    city: data.city.trim(),
    state: data.state.trim().toUpperCase().slice(0, 2),
    country: DEFAULT_COUNTRY
  }
}

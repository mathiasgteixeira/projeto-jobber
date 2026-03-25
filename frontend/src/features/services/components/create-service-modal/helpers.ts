import { type FieldValues } from 'react-hook-form'
import { FormFields } from './constants'
import type { Service } from '../../types'

function toLocalDateString(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function toLocalTimeString(date: Date): string {
  const h = String(date.getHours()).padStart(2, '0')
  const min = String(date.getMinutes()).padStart(2, '0')
  return `${h}:${min}`
}

export function serviceToFormValues(service: Service): FieldValues {
  const start = new Date(service.startDate)
  const end = service.endDate ? new Date(service.endDate) : null
  const address = service.address

  return {
    [FormFields.Title]: service.title,
    [FormFields.Description]: service.description,
    [FormFields.TypeServiceId]:
      (service.typeServiceId || service.typeService?.id) ?? '',
    [FormFields.StartDate]: toLocalDateString(start),
    [FormFields.StartTime]: toLocalTimeString(start),
    [FormFields.EndDate]: end ? toLocalDateString(end) : '',
    [FormFields.EndTime]: end ? toLocalTimeString(end) : '',
    [FormFields.Price]: service.price,
    [FormFields.Cep]: address?.cep ?? '',
    [FormFields.PublicPlace]: address?.publicPlace ?? '',
    [FormFields.Number]: address?.number ?? '',
    [FormFields.Complement]: address?.complement ?? '',
    [FormFields.District]: address?.district ?? '',
    [FormFields.City]: address?.city ?? '',
    [FormFields.State]: address?.state ?? '',
    [FormFields.IsRemote]: service.isRemote ?? false
  }
}

export function hasValidAddress(data: FieldValues, isRemote: boolean): boolean {
  if (isRemote) return false
  return (
    !!data[FormFields.Cep]?.trim() &&
    !!data[FormFields.PublicPlace]?.trim() &&
    data[FormFields.Number] &&
    !!data[FormFields.District]?.trim() &&
    !!data[FormFields.City]?.trim() &&
    !!data[FormFields.State]
  )
}

export function buildServicePayload(data: FieldValues) {
  const isRemote = Boolean(data[FormFields.IsRemote])
  const startDate = new Date(
    `${data[FormFields.StartDate]}T${data[FormFields.StartTime]}:00`
  ).toISOString()
  const endDate =
    data[FormFields.EndDate] && data[FormFields.EndTime]
      ? new Date(
          `${data[FormFields.EndDate]}T${data[FormFields.EndTime]}:00`
        ).toISOString()
      : null

  return {
    title: (data[FormFields.Title] as string).trim(),
    description: data[FormFields.Description],
    price: Number(data[FormFields.Price]),
    startDate,
    endDate,
    typeServiceId: data[FormFields.TypeServiceId],
    isRemote
  }
}

export function buildAddressPayload(data: FieldValues, serviceId: string) {
  return {
    serviceId,
    cep: (data[FormFields.Cep] as string).trim(),
    publicPlace: (data[FormFields.PublicPlace] as string).trim(),
    number: Number(data[FormFields.Number]),
    complement: (data[FormFields.Complement] as string)?.trim() || null,
    district: (data[FormFields.District] as string).trim(),
    city: (data[FormFields.City] as string).trim(),
    state: data[FormFields.State],
    country: (data.country as string) || 'Brasil'
  }
}

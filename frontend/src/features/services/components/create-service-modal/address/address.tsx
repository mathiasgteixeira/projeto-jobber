'use client'

import { MapPin } from 'lucide-react'
import { useFormContext } from 'react-hook-form'
import type { FieldError as RHFFieldError } from 'react-hook-form'

import { Input } from '@/shared/components/ui/input/input'
import { RequiredMark } from '@/shared/components/ui'
import { BRAZILIAN_STATES } from '@/shared/lib'

import { FormFields, STYLES, VALIDATION_MESSAGES } from '../constants'
import { FieldError, getInputClassName } from '../form-field'

export function ModalServiceAddress() {
  const {
    register,
    getValues,
    formState: { errors }
  } = useFormContext()

  const requireWhenNotRemote = (msg: string) => (value: unknown) => {
    if (getValues(FormFields.IsRemote)) return true
    return value != null && String(value).trim() !== '' ? true : msg
  }

  const inputClass = (field: FormFields) => getInputClassName(!!errors[field])

  return (
    <div className="space-y-4 pb-6 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-gray-400" />
        <h3 className="text-sm font-bold text-gray-800">Endereço do serviço</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className={STYLES.labelSm}>
            CEP <RequiredMark />
          </label>
          <Input
            {...register(FormFields.Cep, {
              validate: requireWhenNotRemote(
                VALIDATION_MESSAGES.address.cepRequired
              ),
              maxLength: {
                value: 8,
                message: VALIDATION_MESSAGES.address.cepMaxLength
              }
            })}
            className={inputClass(FormFields.Cep)}
            maxLength={8}
          />
          <FieldError
            error={errors[FormFields.Cep] as RHFFieldError | undefined}
          />
        </div>
        <div className="space-y-1">
          <label className={STYLES.labelSm}>
            Rua / Avenida <RequiredMark />
          </label>
          <Input
            {...register(FormFields.PublicPlace, {
              validate: requireWhenNotRemote(
                VALIDATION_MESSAGES.address.publicPlaceRequired
              )
            })}
            className={inputClass(FormFields.PublicPlace)}
          />
          <FieldError
            error={errors[FormFields.PublicPlace] as RHFFieldError | undefined}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className={STYLES.labelSm}>
            Número <RequiredMark />
          </label>
          <Input
            {...register(FormFields.Number, {
              validate: requireWhenNotRemote(
                VALIDATION_MESSAGES.address.numberRequired
              )
            })}
            className={inputClass(FormFields.Number)}
          />
          <FieldError
            error={errors[FormFields.Number] as RHFFieldError | undefined}
          />
        </div>
        <div className="space-y-1">
          <label className={STYLES.labelSm}>Complemento</label>
          <Input
            {...register(FormFields.Complement)}
            className={inputClass(FormFields.Complement)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className={STYLES.labelSm}>
            Bairro <RequiredMark />
          </label>
          <Input
            {...register(FormFields.District, {
              validate: requireWhenNotRemote(
                VALIDATION_MESSAGES.address.districtRequired
              )
            })}
            className={inputClass(FormFields.District)}
          />
          <FieldError
            error={errors[FormFields.District] as RHFFieldError | undefined}
          />
        </div>
        <div className="space-y-1">
          <label className={STYLES.labelSm}>
            Cidade <RequiredMark />
          </label>
          <Input
            {...register(FormFields.City, {
              validate: requireWhenNotRemote('Cidade é obrigatória')
            })}
            className={inputClass(FormFields.City)}
          />
          <FieldError
            error={errors[FormFields.City] as RHFFieldError | undefined}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className={STYLES.labelSm}>
            Estado <RequiredMark />
          </label>
          <select
            {...register(FormFields.State, {
              validate: requireWhenNotRemote(
                VALIDATION_MESSAGES.address.stateRequired
              )
            })}
            className={inputClass(FormFields.State)}
          >
            {BRAZILIAN_STATES.map(({ value, label }) => (
              <option key={value || 'empty'} value={value}>
                {label}
              </option>
            ))}
          </select>
          <FieldError
            error={errors[FormFields.State] as RHFFieldError | undefined}
          />
        </div>
        <div className="space-y-1">
          <label className={STYLES.labelSm}>País</label>
          <div className="flex h-11 w-full items-center rounded-lg border border-transparent bg-[#F3F4F6] px-3 text-sm text-gray-600">
            Brasil
          </div>
        </div>
      </div>
    </div>
  )
}

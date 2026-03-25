'use client'

import { useCallback, useState } from 'react'
import { Input } from '@/shared/components/ui/input/input'
import { useFormContext } from 'react-hook-form'
import { useCurrencyMask } from '@/shared/components/forms'
import {
  formatNumberToBrlCurrencyInput,
  parseBrlCurrencyInputToNumber
} from '@/shared/lib/format'

import { RequiredMark } from '@/shared/components/ui'
import { FormFields, STYLES } from '../constants'
import { FieldError, getInputClassName } from '../form-field'
import type { FieldError as RHFFieldError } from 'react-hook-form'

export function ModalServicePrice() {
  const { setValue, formState, getValues, register } = useFormContext()
  const { errors } = formState

  const rawDefault = getValues(FormFields.Price)
  const numDefault = typeof rawDefault === 'number' ? rawDefault : 0
  const [initialDisplay] = useState(() =>
    numDefault > 0 ? formatNumberToBrlCurrencyInput(numDefault) : ''
  )

  const onAccept = useCallback(
    (display: string) => {
      const num = parseBrlCurrencyInputToNumber(display)
      setValue(FormFields.Price, num ?? '', {
        shouldValidate: true,
        shouldDirty: true
      })
    },
    [setValue]
  )

  const { ref: maskRef } = useCurrencyMask(initialDisplay, onAccept)
  const inputClass = getInputClassName(!!errors[FormFields.Price])

  register(FormFields.Price, { required: true })

  return (
    <div className="space-y-1">
      <label className={STYLES.label}>
        Valor do serviço (R$) <RequiredMark />
      </label>
      <Input
        type="text"
        inputMode="decimal"
        ref={maskRef}
        placeholder="0,00"
        className={inputClass}
      />
      <FieldError
        error={errors[FormFields.Price] as RHFFieldError | undefined}
      />
    </div>
  )
}

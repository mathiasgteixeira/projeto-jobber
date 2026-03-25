import type { UseFormRegisterReturn } from 'react-hook-form'
import { Input } from '@/shared/components/ui/input'
import { RequiredMark } from '@/shared/components/ui'
import { FormFieldError } from '@/shared/components/forms'

export type DateTimeFieldsProps = {
  label: string
  dateRegister: UseFormRegisterReturn
  timeRegister: UseFormRegisterReturn
  dateValue?: string
  dateError?: string
  timeError?: string
  dateRequired?: boolean
  timeRequired?: boolean
  minDate?: string
  maxDate?: string
  maxTime?: string
  dateInputId?: string
  timeInputId?: string
  inputClassName?: string
}

export function DateTimeFields(props: DateTimeFieldsProps) {
  const {
    label,
    dateRegister,
    timeRegister,
    dateValue,
    dateError,
    timeError,
    dateRequired = false,
    timeRequired = false,
    minDate,
    maxDate,
    maxTime,
    dateInputId,
    timeInputId,
    inputClassName
  } = props

  const isTimeDisabled = !dateValue?.trim()

  return (
    <div className="space-y-1">
      <label className="text-[14px] font-bold text-gray-800 mb-1 block">
        {label}
        {(dateRequired || timeRequired) && <RequiredMark />}
      </label>
      <div className="flex gap-2">
        <Input
          id={dateInputId}
          type="date"
          {...dateRegister}
          required={dateRequired}
          min={minDate}
          max={maxDate}
          aria-invalid={!!dateError}
          className={inputClassName}
        />
        <Input
          id={timeInputId}
          type="time"
          {...timeRegister}
          required={timeRequired}
          max={maxTime}
          disabled={isTimeDisabled}
          title={isTimeDisabled ? 'Informe a data primeiro' : undefined}
          aria-invalid={!!timeError}
          className={inputClassName}
        />
      </div>
      <FormFieldError
        message={dateError || timeError}
        className="text-xs text-destructive"
        withIcon
      />
    </div>
  )
}

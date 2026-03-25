import type { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import { useFormContext, useWatch } from 'react-hook-form'
import { DateTimeFields } from '@/shared/components/forms'
import { FormFields } from '../constants'
import { getInputClassName } from '../form-field'

type ModalServiceDatesProps = {
  register: UseFormRegister<FieldValues>
  errors: FieldErrors<FieldValues>
}

function getTodayDateInputValue(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function ModalServiceDates(props: ModalServiceDatesProps) {
  const { register, errors } = props
  const { control, getValues } = useFormContext<FieldValues>()
  const startDateValue = useWatch({ control, name: FormFields.StartDate })
  const endDateValue = useWatch({ control, name: FormFields.EndDate })
  const inputClass = (field: FormFields) => getInputClassName(!!errors[field])

  const today = getTodayDateInputValue()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <DateTimeFields
        label="Data e horário de início"
        dateRegister={register(FormFields.StartDate, { required: true })}
        timeRegister={register(FormFields.StartTime, {
          required: true,
          validate: (time) => {
            const date = getValues(FormFields.StartDate)
            if (!date || !time) return true
            const selected = new Date(`${date}T${time}:00`)
            return selected > new Date() || 'O horário deve ser futuro.'
          }
        })}
        dateValue={startDateValue}
        dateRequired
        timeRequired
        minDate={today}
        dateError={errors[FormFields.StartDate]?.message as string | undefined}
        timeError={errors[FormFields.StartTime]?.message as string | undefined}
        inputClassName={
          inputClass(FormFields.StartDate) || inputClass(FormFields.StartTime)
        }
      />
      <DateTimeFields
        label="Data e horário de término"
        dateRegister={register(FormFields.EndDate)}
        timeRegister={register(FormFields.EndTime)}
        dateValue={endDateValue}
        dateError={errors[FormFields.EndDate]?.message as string | undefined}
        timeError={errors[FormFields.EndTime]?.message as string | undefined}
        inputClassName={
          inputClass(FormFields.EndDate) || inputClass(FormFields.EndTime)
        }
      />
    </div>
  )
}

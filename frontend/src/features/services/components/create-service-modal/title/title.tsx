import { Input } from '@/shared/components/ui/input'
import { RequiredMark } from '@/shared/components/ui'
import { FormFields, STYLES, VALIDATION_MESSAGES } from '../constants'
import { useFormContext } from 'react-hook-form'
import { FieldError, getInputClassName } from '../form-field'
import type { FieldError as FieldErrorType } from 'react-hook-form'

export function ModalServiceTitle() {
  const {
    register,
    formState: { errors }
  } = useFormContext()

  const inputClass = (field: FormFields) => getInputClassName(!!errors[field])

  return (
    <div className="space-y-1">
      <label className={STYLES.label}>
        Título do serviço <RequiredMark />
      </label>
      <Input
        {...register(FormFields.Title, {
          required: VALIDATION_MESSAGES.title.required,
          minLength: {
            value: 3,
            message: VALIDATION_MESSAGES.title.minLength
          }
        })}
        className={inputClass(FormFields.Title)}
        placeholder="Ex: Pintura residencial"
      />
      <FieldError
        error={errors[FormFields.Title] as FieldErrorType | undefined}
      />
    </div>
  )
}

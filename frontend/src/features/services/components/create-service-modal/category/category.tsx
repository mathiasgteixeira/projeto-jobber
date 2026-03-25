import { TypeServiceItem } from '@/features/services/api/type-services/type-services.types'
import { RequiredMark } from '@/shared/components/ui'
import { FormFields, STYLES } from '../constants'
import { FieldError, getInputClassName } from '../form-field'
import type { FieldError as RHFFieldError } from 'react-hook-form'
import type { FieldValues, UseFormRegister, FieldErrors } from 'react-hook-form'

type ModalServiceCategoryProps = {
  register: UseFormRegister<FieldValues>
  errors: FieldErrors<FieldValues>
  categories: TypeServiceItem[]
}

export function ModalServiceCategory(props: ModalServiceCategoryProps) {
  const { register, errors, categories } = props

  const inputClass = (field: FormFields) => getInputClassName(!!errors[field])

  return (
    <div className="space-y-1">
      <label className={STYLES.label}>
        Categoria <RequiredMark />
      </label>
      <select
        {...register(FormFields.TypeServiceId, { required: true })}
        className={inputClass(FormFields.TypeServiceId)}
      >
        <option value="">Selecione</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </select>
      <FieldError
        error={errors[FormFields.TypeServiceId] as RHFFieldError | undefined}
      />
    </div>
  )
}

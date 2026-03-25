import { cn } from '@/shared/lib'
import { FormFields, STYLES } from '../../constants'
import { FieldError } from '../../form-field'
import type { FieldError as RHFFieldError } from 'react-hook-form'
import type { FieldValues, UseFormRegister, FieldErrors } from 'react-hook-form'

type AiBoxDescriptionProps = {
  register: UseFormRegister<FieldValues>
  errors: FieldErrors<FieldValues>
}

export function AiBoxDescription(props: AiBoxDescriptionProps) {
  const { register, errors } = props

  const classNames = cn(
    STYLES.inputBase.replace('h-11 ', ''),
    'min-h-[120px] w-full resize-none p-4',
    errors[FormFields.Description] ? STYLES.inputError : STYLES.inputNormal
  )
  return (
    <>
      <textarea
        {...register(FormFields.Description, { required: true })}
        className={classNames}
        placeholder="Descreva o que você precisa..."
      />
      <FieldError
        error={errors[FormFields.Description] as RHFFieldError | undefined}
      />
      <p className={STYLES.help}>
        Seja claro e específico para atrair os melhores profissionais
      </p>
    </>
  )
}

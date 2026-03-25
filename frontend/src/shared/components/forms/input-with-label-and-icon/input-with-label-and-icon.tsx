'use client'

import { Input, Label } from '@/shared/components/ui'
import { useFormContext } from 'react-hook-form'

type InputWithLabelAndIconProps = {
  name: string
  label: string
  type?: string
  placeholder?: string
  required?: boolean
  icon: React.ReactNode
  /** Quando true, o campo não é controlado pelo form (ex.: CPF somente leitura) */
  disabled?: boolean
  /** Valor exibido quando disabled (obrigatório se disabled) */
  value?: string
  className?: string
}

export function InputWithLabelAndIcon(props: InputWithLabelAndIconProps) {
  const {
    name,
    label,
    type = 'text',
    placeholder,
    required = false,
    icon,
    disabled = false,
    value,
    className
  } = props

  const { register } = useFormContext()

  return (
    <div className="space-y-2">
      <Label
        htmlFor={name}
        className={disabled ? 'flex items-center gap-2' : undefined}
      >
        {label}
        {disabled && (
          <span className="text-xs text-muted-foreground font-normal">
            (Não editável)
          </span>
        )}
      </Label>
      <div className="relative">
        <span className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground [&>svg]:size-4">
          {icon}
        </span>
        {disabled ? (
          <Input
            id={name}
            value={value ?? ''}
            disabled
            className={`pl-9 bg-muted cursor-not-allowed ${className ?? ''}`}
            readOnly
          />
        ) : (
          <Input
            id={name}
            type={type}
            placeholder={placeholder}
            className={`pl-9 ${className ?? ''}`}
            required={!!required}
            {...register(name)}
          />
        )}
      </div>
    </div>
  )
}

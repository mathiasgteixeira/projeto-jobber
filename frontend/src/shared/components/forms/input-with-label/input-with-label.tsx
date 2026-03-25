'use client'

import { Input, Label, RequiredMark } from '@/shared/components/ui'
import { Controller, useFormContext } from 'react-hook-form'

type InputWithLabel = {
  type: string
  placeholder: string
  label: string
  id: string
  required?: boolean
}

type InputWithLabelControledProps = InputWithLabel & {
  controled?: boolean
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']
  autoComplete?: string
  transform?: (value: string) => string
  onFocus?: () => void
  onBlurAction?: () => void
  className?: string
}

export function InputWithLabel(props: InputWithLabel) {
  const { type, placeholder, label, id, required } = props

  const { register, clearErrors } = useFormContext()
  const fieldName = id || type
  const field = register(fieldName)

  return (
    <>
      <Label htmlFor={fieldName}>
        {label}
        {required && <RequiredMark />}
      </Label>
      <Input
        id={fieldName}
        type={type}
        placeholder={placeholder}
        {...field}
        required={!!required}
        onChange={(e) => {
          field.onChange(e)
          clearErrors(fieldName)
        }}
      />
    </>
  )
}

export function InputWithLabelControled(props: InputWithLabelControledProps) {
  const {
    type,
    placeholder,
    label,
    id,
    required,
    inputMode,
    autoComplete,
    transform,
    onFocus,
    onBlurAction,
    className
  } = props

  const { control } = useFormContext()

  return (
    <Controller
      name={id}
      control={control}
      rules={{ required: !!required }}
      render={({ field }) => (
        <>
          <Label htmlFor={id}>
            {label}
            {required && <RequiredMark />}
          </Label>
          <Input
            id={id}
            type={type}
            inputMode={inputMode}
            autoComplete={autoComplete}
            placeholder={placeholder}
            value={field.value}
            onChange={(e) => field.onChange(transform?.(e.target.value))}
            onFocus={onFocus}
            onBlur={() => {
              onBlurAction?.()
              field.onBlur()
            }}
            required={!!required}
            className={className}
          />
        </>
      )}
    />
  )
}

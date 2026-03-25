'use client'

import { Input, Label } from '@/shared/components/ui'
import { FORM_FIELD_ERROR_TYPE } from '@/shared/lib/constants'
import { FormFieldError } from '../form-field-error'
import { useCallback, useRef, useState, type ReactNode } from 'react'
import {
  type FieldValues,
  type Path,
  type PathValue,
  type UseFormReturn
} from 'react-hook-form'
import { cn } from '@/shared/lib'
import type { MaskHook } from './types'

type FormFieldError = { message?: string; type?: string }

type MaskedInputProps<T extends FieldValues = FieldValues> = {
  label: string
  type?: string
  mask: MaskHook
  methods: UseFormReturn<T>
  fieldName: Path<T>
  validateInput?: ((value: string) => true | string) | undefined
  icon?: ReactNode
}

export function MaskedInput<T extends FieldValues = FieldValues>(
  props: MaskedInputProps<T>
) {
  const {
    label,
    mask,
    methods,
    validateInput,
    type = 'text',
    fieldName,
    icon
  } = props

  const [initialValue] = useState(
    () => methods.getValues(fieldName) as string | undefined
  )

  const onAccept = useCallback(
    (value: string) => {
      methods.setValue(fieldName, value as PathValue<T, Path<T>>, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true
      })
      methods.clearErrors(fieldName)
    },
    [methods, fieldName]
  )

  const maskHook = mask(initialValue, onAccept)
  const { ref: maskRef } = maskHook
  const inputRef = useRef<HTMLInputElement | null>(null)

  const fieldError = methods.formState.errors[fieldName] as
    | FormFieldError
    | undefined
  const error = fieldError?.message
  const hasInteracted = Boolean(
    methods.formState.touchedFields[
      fieldName as keyof typeof methods.formState.touchedFields
    ]
  )
  const isServerError = fieldError?.type === FORM_FIELD_ERROR_TYPE.SERVER
  const shouldShowError = !!error && (hasInteracted || isServerError)

  const field = methods.register(fieldName, {
    validate: (value: string) => {
      if (!value) return true
      const isComplete = !String(value).includes('_')
      return (isComplete && validateInput?.(value)) ?? true
    }
  })

  const handleRef = useCallback(
    (element: HTMLInputElement | null) => {
      field.ref(element)
      inputRef.current = element
      if (
        maskRef &&
        element &&
        typeof maskRef === 'object' &&
        'current' in maskRef
      ) {
        const ref = maskRef as { current: HTMLInputElement | null }
        ref.current = element
      }
    },
    [field, maskRef]
  )

  const inputElement = (
    <Input
      id={field.name}
      name={field.name}
      type={type}
      ref={handleRef}
      onBlur={field.onBlur}
      className={cn(
        icon && 'pl-9',
        shouldShowError && 'border-destructive aria-invalid:border-destructive'
      )}
      aria-invalid={shouldShowError}
    />
  )

  return (
    <div className="space-y-2">
      <Label htmlFor={field.name}>{label}</Label>
      {icon ? (
        <div className="relative">
          <span className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground [&>svg]:size-4">
            {icon}
          </span>
          {inputElement}
        </div>
      ) : (
        inputElement
      )}

      {shouldShowError && <FormFieldError message={error} />}
    </div>
  )
}

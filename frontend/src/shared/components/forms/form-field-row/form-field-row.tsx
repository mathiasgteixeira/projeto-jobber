'use client'

import { Label, RequiredMark } from '@/shared/components/ui'
import { FormFieldError } from '../form-field-error'

type FormFieldRowProps = {
  label: string
  htmlFor: string
  required?: boolean
  error?: string
  children: React.ReactNode
}

export function FormFieldRow({
  label,
  htmlFor,
  required = false,
  error,
  children
}: FormFieldRowProps) {
  return (
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor={htmlFor} className="text-right col-span-1">
        {label}
        {required && <RequiredMark />}
      </Label>
      <div className="col-span-3 space-y-1">
        {children}
        <FormFieldError message={error} />
      </div>
    </div>
  )
}

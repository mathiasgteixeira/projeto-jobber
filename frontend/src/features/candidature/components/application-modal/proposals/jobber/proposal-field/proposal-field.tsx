import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { RequiredMark } from '@/shared/components/ui'
import { AlertCircle } from 'lucide-react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import type { InputType } from '@/features/services/enums'
import { FormFieldError } from '@/shared/components/forms'

type ProposalFieldProps = {
  id: string
  label: string
  inputType: InputType
  register: UseFormRegisterReturn
  isChanged: boolean
  changedMessage: string
  prefix?: string
  placeholder?: string
  step?: string
  min?: string
  max?: string
  error?: string
  inputMode?: 'text' | 'decimal' | 'numeric'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  maskRef?: React.Ref<any>
  required?: boolean
}

export function ProposalField(props: ProposalFieldProps) {
  const {
    id,
    label,
    inputType,
    register,
    isChanged,
    changedMessage,
    prefix,
    placeholder,
    step,
    min,
    max,
    error,
    inputMode,
    maskRef,
    required
  } = props

  const stateClassName = error
    ? 'border-red-500 ring-2 ring-red-500/20 bg-red-50/30'
    : isChanged
      ? 'border-[#f7be16] ring-2 ring-[#f7be16]/20 bg-amber-50/30'
      : 'border-gray-300'

  const useMask = !!maskRef

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
        {required && <RequiredMark />}
      </Label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
            {prefix}
          </span>
        )}
        <Input
          id={id}
          type={inputType}
          inputMode={inputMode}
          step={useMask ? undefined : step}
          min={useMask ? undefined : min}
          max={useMask ? undefined : max}
          placeholder={placeholder}
          ref={useMask ? maskRef : register.ref}
          name={useMask ? undefined : register.name}
          onChange={useMask ? undefined : register.onChange}
          onBlur={useMask ? undefined : register.onBlur}
          aria-invalid={!!error}
          className={`${prefix ? 'pl-10' : ''} text-base font-semibold ${stateClassName}`}
        />
      </div>
      <FormFieldError
        message={error}
        withIcon
        className="text-xs text-red-600"
      />
      {isChanged && !error && (
        <p className="text-xs text-amber-700 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {changedMessage}
        </p>
      )}
    </div>
  )
}

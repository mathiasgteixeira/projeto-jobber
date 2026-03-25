import type { UseFormReturn } from 'react-hook-form'
import type { FormRegisterStep2Values } from '../types'
import { applyServerErrors } from './apply-server-errors'

const STEP_2_FIELD_NAMES: (keyof FormRegisterStep2Values)[] = [
  'email',
  'password',
  'confirmPassword'
]

export function applyStep2FormErrors(
  methods: UseFormReturn<FormRegisterStep2Values>,
  fieldErrors: Record<string, string>
): void {
  applyServerErrors(methods, fieldErrors, STEP_2_FIELD_NAMES)
}

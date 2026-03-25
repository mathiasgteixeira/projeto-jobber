import type { FieldValues, Path, UseFormReturn } from 'react-hook-form'
import { FORM_FIELD_ERROR_TYPE } from '@/shared/lib/constants'

export function applyServerErrors<T extends FieldValues>(
  methods: UseFormReturn<T>,
  fieldErrors: Record<string, string>,
  fieldNames: readonly (keyof T)[]
): void {
  for (const field of fieldNames) {
    const message = fieldErrors[field as string]
    if (message) {
      methods.setError(field as Path<T>, {
        type: FORM_FIELD_ERROR_TYPE.SERVER,
        message
      })
    }
  }
}

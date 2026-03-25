'use client'

import type { FieldError as FieldErrorType } from 'react-hook-form'
import { STYLES } from './constants'

export function FieldError({ error }: { error?: FieldErrorType }) {
  if (!error?.message) return null
  return <p className={STYLES.error}>{String(error.message)}</p>
}

export function getInputClassName(hasError: boolean): string {
  return `${STYLES.inputBase} ${hasError ? STYLES.inputError : STYLES.inputNormal}`
}

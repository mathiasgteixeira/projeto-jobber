'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import type { RegisterStep1Values } from '../types'
import { DEFAULT_STEP_1_VALUES } from '../constants'
import { REGISTER_STEP_1_FIELDS } from '../types'
import { applyServerErrors } from '../utils/apply-server-errors'

type UseFirstStepFormOptions = {
  initialData?: RegisterStep1Values
  externalErrors?: Record<string, string>
}

export function useFirstStepForm(options: UseFirstStepFormOptions = {}) {
  const { initialData, externalErrors } = options
  const methods = useForm<RegisterStep1Values>({
    defaultValues: initialData ?? DEFAULT_STEP_1_VALUES
  })

  useEffect(() => {
    if (initialData) methods.reset(initialData)
  }, [initialData, methods])

  useEffect(() => {
    if (!externalErrors || Object.keys(externalErrors).length === 0) return
    applyServerErrors(methods, externalErrors, REGISTER_STEP_1_FIELDS)
  }, [externalErrors, methods])

  const onSubmit = (onNext: (data: RegisterStep1Values) => void) => {
    onNext(methods.getValues())
  }

  return { methods, onSubmit }
}

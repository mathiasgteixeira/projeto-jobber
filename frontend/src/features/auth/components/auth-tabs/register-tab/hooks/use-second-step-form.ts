'use client'

import { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import type { FormRegisterStep2Values, RegisterStep2Preserved } from '../types'
import { DEFAULT_STEP_2_VALUES } from '../constants'

type UseSecondStepFormOptions = {
  initialStep2Data?: RegisterStep2Preserved
  onStep2DataChange?: (data: RegisterStep2Preserved) => void
}

export function useSecondStepForm(options: UseSecondStepFormOptions = {}) {
  const { initialStep2Data, onStep2DataChange } = options

  const methods = useForm<FormRegisterStep2Values>({
    defaultValues: initialStep2Data
      ? {
          email: initialStep2Data.email,
          password: initialStep2Data.password,
          confirmPassword: initialStep2Data.confirmPassword
        }
      : DEFAULT_STEP_2_VALUES
  })

  const [acceptedTerms, setAcceptedTerms] = useState(
    initialStep2Data?.acceptedTerms ?? false
  )
  const acceptedTermsRef = useRef(acceptedTerms)
  acceptedTermsRef.current = acceptedTerms

  const [showTermsModal, setShowTermsModal] = useState(false)
  const [hasOpenedTerms, setHasOpenedTerms] = useState(false)
  const hasAppliedInitialDataRef = useRef(false)
  const prevAcceptedTermsRef = useRef(acceptedTerms)

  useEffect(() => {
    if (!initialStep2Data || hasAppliedInitialDataRef.current) return
    hasAppliedInitialDataRef.current = true
    methods.reset({
      email: initialStep2Data.email,
      password: initialStep2Data.password,
      confirmPassword: initialStep2Data.confirmPassword
    })
    setAcceptedTerms(initialStep2Data.acceptedTerms)
  }, [initialStep2Data, methods])

  useEffect(() => {
    if (!onStep2DataChange) return
    const subscription = methods.watch((values) => {
      onStep2DataChange({
        email: values.email ?? '',
        password: values.password ?? '',
        confirmPassword: values.confirmPassword ?? '',
        acceptedTerms: acceptedTermsRef.current
      })
    })
    return () => subscription.unsubscribe()
  }, [onStep2DataChange, methods])

  useEffect(() => {
    if (!onStep2DataChange || prevAcceptedTermsRef.current === acceptedTerms)
      return
    prevAcceptedTermsRef.current = acceptedTerms
    onStep2DataChange({
      ...methods.getValues(),
      acceptedTerms
    })
  }, [acceptedTerms, onStep2DataChange, methods])

  const openTerms = (e: React.MouseEvent) => {
    e.preventDefault()
    setShowTermsModal(true)
    setHasOpenedTerms(true)
  }

  const acceptTerms = () => {
    setAcceptedTerms(true)
    setShowTermsModal(false)
  }

  const closeTerms = () => {
    setShowTermsModal(false)
  }

  return {
    methods,
    acceptedTerms,
    setAcceptedTerms,
    showTermsModal,
    hasOpenedTerms,
    openTerms,
    acceptTerms,
    closeTerms
  }
}

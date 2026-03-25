'use client'

import { useState } from 'react'
import { RegisterStepType } from '@/features/auth/enums'
import type {
  RegisterStep1Values,
  RegisterStep2Preserved,
  RegisterValidationError
} from '../types'

export function useRegisterFlow() {
  const [registerStep, setRegisterStep] = useState<RegisterStepType>(
    RegisterStepType.FIRST
  )
  const [firstStepData, setFirstStepData] =
    useState<RegisterStep1Values | null>(null)
  const [secondStepData, setSecondStepData] =
    useState<RegisterStep2Preserved | null>(null)
  const [registrationError, setRegistrationError] =
    useState<RegisterValidationError | null>(null)

  const handleFirstStepNext = (data: RegisterStep1Values) => {
    setFirstStepData(data)
    setRegistrationError(null)
    setRegisterStep(RegisterStepType.SECOND)
  }

  const handleBackToStep1 = () => {
    setRegistrationError(null)
    setRegisterStep(RegisterStepType.FIRST)
  }

  const handleRegisterError = (error: RegisterValidationError) => {
    setRegistrationError(error)
    if (error.step === 1) {
      setRegisterStep(RegisterStepType.FIRST)
    }
  }

  const step1Error = registrationError?.step === 1 ? registrationError : null

  return {
    registerStep,
    firstStepData,
    secondStepData,
    setSecondStepData,
    step1Error,
    handleFirstStepNext,
    handleBackToStep1,
    handleRegisterError
  }
}

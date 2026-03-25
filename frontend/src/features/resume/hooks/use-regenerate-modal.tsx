'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { TOTAL_STEPS } from '../components/preview/regenerate-modal/progress-steps'
import { ModalPhase } from '../components/preview/regenerate-modal'

const STEP_INTERVAL_MS = 1500
const CLOSE_DELAY_MS = 1500

type UseRegenerateModalStateParams = {
  isRegenerating: boolean
}

export function useRegenerateModalState({
  isRegenerating
}: UseRegenerateModalStateParams) {
  const [currentStep, setCurrentStep] = useState(0)
  const [phase, setPhase] = useState<ModalPhase>(ModalPhase.IDLE)

  const [prevIsRegenerating, setPrevIsRegenerating] = useState(isRegenerating)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  if (isRegenerating !== prevIsRegenerating) {
    setPrevIsRegenerating(isRegenerating)

    if (isRegenerating) {
      setCurrentStep(0)
      setPhase(ModalPhase.LOADING)
    } else if (prevIsRegenerating) {
      setCurrentStep(TOTAL_STEPS)
      setPhase(ModalPhase.TYPING)
    }
  }

  useEffect(() => {
    if (phase !== ModalPhase.LOADING || currentStep >= TOTAL_STEPS - 1) return

    stepTimerRef.current = setTimeout(() => {
      setCurrentStep((prev) => prev + 1)
    }, STEP_INTERVAL_MS)

    return () => {
      if (stepTimerRef.current) {
        clearTimeout(stepTimerRef.current)
      }
    }
  }, [currentStep, phase])

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current)
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  const handleTypingComplete = useCallback(() => {
    setPhase(ModalPhase.DONE)

    closeTimerRef.current = setTimeout(() => {
      setPhase(ModalPhase.IDLE)
    }, CLOSE_DELAY_MS)
  }, [])

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open && !isRegenerating) setPhase(ModalPhase.IDLE)
    },
    [isRegenerating]
  )

  return {
    currentStep,
    phase,
    isOpen: phase !== ModalPhase.IDLE,
    handleTypingComplete,
    handleOpenChange
  }
}

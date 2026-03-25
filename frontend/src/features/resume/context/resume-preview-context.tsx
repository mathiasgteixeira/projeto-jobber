'use client'

import { createContext, useContext } from 'react'
import type { ResumeData } from '../types/types'

type ResumePreviewContextValue = {
  data: ResumeData
  isEditMode: boolean
  isRegenerating: boolean
  updateData: (updater: ResumeData | ((prev: ResumeData) => ResumeData)) => void
  handleEnterEditMode: () => void
  handleSaveChanges: () => void
  handleCancelEdit: () => void
  handleDownload: () => Promise<void>
  handleRegenerateAI: () => Promise<void>
}

const ResumePreviewContext = createContext<ResumePreviewContextValue | null>(
  null
)

export function ResumePreviewProvider({
  value,
  children
}: {
  value: ResumePreviewContextValue
  children: React.ReactNode
}) {
  return (
    <ResumePreviewContext.Provider value={value}>
      {children}
    </ResumePreviewContext.Provider>
  )
}

export function useResumePreviewContext() {
  const ctx = useContext(ResumePreviewContext)
  if (!ctx) {
    throw new Error(
      'useResumePreviewContext must be used within ResumePreviewProvider'
    )
  }
  return ctx
}

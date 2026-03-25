'use client'

import { ResumeHeader } from './header'
import { MainContainer } from './main'
import { ExportCurriculumModal } from './export-modal'
import { useRouter } from 'next/navigation'
import { useAuthContext } from '@/features/auth/context/use-auth-context'
import { useResumeExport } from '../hooks/use-resume-export'
import { setResumeDataInStorage } from '../utils/storage'
import { ResumeData } from '../types'
import { useCallback, useState } from 'react'

type ResumeContentProps = {
  isPublic?: boolean
}

export function ResumeContent({ isPublic = false }: ResumeContentProps) {
  const router = useRouter()
  const { user } = useAuthContext()
  const [hasExperiences, setHasExperiences] = useState(false)

  const handleExperienceCountChange = useCallback((count: number) => {
    setHasExperiences(count > 0)
  }, [])

  const {
    showExportModal,
    isGenerating,
    isGenerated,
    error,
    resumeData,
    handleExportClick,
    handleDownloadPDF,
    handleCloseExportModal
  } = useResumeExport({ user })

  const handlePreviewPDF = () => {
    if (!resumeData) return

    setResumeDataInStorage(resumeData as ResumeData)
    router.push('/profile/resume/preview')
  }

  return (
    <>
      <ResumeHeader
        onBack={router.back}
        isPublic={isPublic}
        onExportClick={handleExportClick}
        hasExperiences={hasExperiences}
      />

      <MainContainer
        isPublic={isPublic}
        onExperienceCountChange={handleExperienceCountChange}
      />

      <ExportCurriculumModal
        isOpen={showExportModal}
        onClose={handleCloseExportModal}
        isGenerating={isGenerating}
        isGenerated={isGenerated}
        error={error}
        onDownloadPDF={handleDownloadPDF}
        onPreviewPDF={handlePreviewPDF}
        onRetry={handleExportClick}
        user={user}
      />
    </>
  )
}

import { useState } from 'react'
import { toast } from 'sonner'
import { CheckCircle2 } from 'lucide-react'
import { pdf } from '@react-pdf/renderer'
import { ResumePdfDocument } from '../components/pdf-template/pdf-document'
import { generateResumeData } from '../utils/resume-export.service'
import { downloadBlob, getResumeFileName } from '../utils/download-blober'
import type { ResumeData } from '../types/types'
import type { UserType } from '@/features/auth/types/auth.types'
import { playAiGeneratedSound, playVictorySound } from '@/shared/lib/sounds'

type UseResumeExportParams = {
  user?: UserType | null
}

export function useResumeExport({ user }: UseResumeExportParams) {
  const [showExportModal, setShowExportModal] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isGenerated, setIsGenerated] = useState(false)
  const [resumeData, setResumeData] = useState<ResumeData | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleExportClick = async () => {
    setShowExportModal(true)

    setIsGenerating(true)
    setIsGenerated(false)

    setError(null)

    try {
      const data = await generateResumeData(user)
      setResumeData(data)
      setIsGenerated(true)

      playAiGeneratedSound()
    } catch (err) {
      console.error(`Erro ao gerar currículo: ${err}`)
      setError('Não foi possível gerar o currículo. Tente novamente.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownloadPDF = async () => {
    if (!resumeData) return

    setShowExportModal(false)

    const blob = await pdf(<ResumePdfDocument data={resumeData} />).toBlob()

    downloadBlob(blob, getResumeFileName(user?.name))

    playVictorySound()

    toast.success('Currículo baixado com sucesso!', {
      icon: <CheckCircle2 className="w-4 h-4" />
    })
  }

  const handleCloseExportModal = () => {
    setShowExportModal(false)

    setTimeout(() => {
      setIsGenerating(false)
      setIsGenerated(false)
    }, 300)
  }

  return {
    showExportModal,
    isGenerating,
    isGenerated,
    error,
    resumeData,
    handleExportClick,
    handleDownloadPDF,
    handleCloseExportModal
  }
}

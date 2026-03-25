import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { CheckCircle2 } from 'lucide-react'
import { pdf } from '@react-pdf/renderer'
import { ResumePdfDocument } from '../components/pdf-template/pdf-document'
import { getResumeSummary } from '../api/curriculum.client'
import {
  getResumeDataFromStorage,
  setResumeDataInStorage
} from '../utils/storage'
import { downloadBlob, getResumeFileName } from '../utils/download-blober'
import type { ResumeData } from '../types/types'
import type { UserType } from '@/features/auth/types/auth.types'
import { playVictorySound, playAiGeneratedSound } from '@/shared/lib/sounds'

type UseResumePreviewParams = {
  user?: UserType | null
}

export function useResumePreview({ user }: UseResumePreviewParams) {
  const [data, setData] = useState<ResumeData | null>(
    getResumeDataFromStorage()
  )
  const [isEditMode, setIsEditMode] = useState(false)
  const [isRegenerating, setIsRegenerating] = useState(false)
  const snapshotRef = useRef<ResumeData | null>(null)

  const updateData = (
    updater: ResumeData | ((prev: ResumeData) => ResumeData)
  ) => {
    setData((prev) => {
      if (!prev) return prev
      return typeof updater === 'function' ? updater(prev) : updater
    })
  }

  const handleEnterEditMode = () => {
    if (!data) return
    snapshotRef.current = structuredClone(data)
    setIsEditMode(true)
  }

  const handleSaveChanges = () => {
    if (!data) return
    setResumeDataInStorage(data)
    snapshotRef.current = null
    setIsEditMode(false)
    toast.success('Alterações salvas!', {
      icon: <CheckCircle2 className="w-4 h-4" />
    })
  }

  const handleCancelEdit = () => {
    if (snapshotRef.current) {
      setData(snapshotRef.current)
      snapshotRef.current = null
    }
    setIsEditMode(false)
  }

  const handleDownload = async () => {
    if (!data) return
    const blob = await pdf(<ResumePdfDocument data={data} />).toBlob()
    downloadBlob(blob, getResumeFileName(user?.name))

    playVictorySound()
    toast.success('Currículo baixado com sucesso!', {
      icon: <CheckCircle2 className="w-4 h-4" />
    })
  }

  const handleRegenerateAI = async () => {
    if (!data) return
    setIsRegenerating(true)
    try {
      const { summary } = await getResumeSummary()
      const updated = { ...data, summary }
      setData(updated)
      setResumeDataInStorage(updated)
      playAiGeneratedSound()
    } catch {
      toast.error('Erro ao regenerar o resumo. Tente novamente.')
    } finally {
      setIsRegenerating(false)
    }
  }

  return {
    data,
    isEditMode,
    isRegenerating,
    updateData,
    handleEnterEditMode,
    handleSaveChanges,
    handleCancelEdit,
    handleDownload,
    handleRegenerateAI
  }
}

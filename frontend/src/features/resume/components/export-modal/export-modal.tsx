import { Dialog, DialogContent } from '@/shared/components/ui/dialog'
import { type UserType } from '@/features/auth/types/auth.types'
import { ExportModalLoadingState } from './loading-state'
import { ExportModalSuccessState } from './success-state'

export type ExportCurriculumModalProps = {
  isOpen: boolean
  onClose: () => void
  isGenerating: boolean
  isGenerated: boolean
  error?: string | null
  user: UserType | null
  onDownloadPDF: () => void
  onPreviewPDF: () => void
  onRetry?: () => void
}

export function ExportCurriculumModal(props: ExportCurriculumModalProps) {
  const {
    isOpen,
    onClose,
    isGenerating,
    isGenerated,
    error,
    user,
    onDownloadPDF,
    onPreviewPDF,
    onRetry
  } = props

  const renderContent = () => {
    if (isGenerating) return <ExportModalLoadingState />

    if (error)
      return (
        <div className="flex flex-col items-center gap-4 py-6 text-center">
          <p className="text-sm text-red-600">{error}</p>
          <div className="flex gap-2">
            {onRetry && (
              <button
                onClick={onRetry}
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
              >
                Tentar novamente
              </button>
            )}
            <button
              onClick={onClose}
              className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-50"
            >
              Fechar
            </button>
          </div>
        </div>
      )

    if (isGenerated)
      return (
        <ExportModalSuccessState
          user={user}
          onDownloadPDF={onDownloadPDF}
          onPreviewPDF={onPreviewPDF}
        />
      )

    return null
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">{renderContent()}</DialogContent>
    </Dialog>
  )
}

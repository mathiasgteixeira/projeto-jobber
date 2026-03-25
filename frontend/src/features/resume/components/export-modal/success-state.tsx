import { DialogDescription, DialogTitle } from '@/shared/components/ui/dialog'

import { DialogHeader } from '@/shared/components/ui/dialog'
import { CheckCircle2 } from 'lucide-react'
import { ExportCurriculumModalProps } from './export-modal'
import { Button } from '@/shared/components/ui/button'
import { Download, Eye, FileText } from 'lucide-react'

type ExportModalSuccessStateProps = Pick<
  ExportCurriculumModalProps,
  'user' | 'onDownloadPDF' | 'onPreviewPDF'
>

type ActionButtonsProps = Pick<
  ExportCurriculumModalProps,
  'onDownloadPDF' | 'onPreviewPDF'
>

type PDFPreviewCardProps = Pick<ExportCurriculumModalProps, 'user'>

export function ExportModalSuccessState(props: ExportModalSuccessStateProps) {
  const { user, onDownloadPDF, onPreviewPDF } = props

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl text-[#0d4a5f] text-center flex items-center justify-center gap-2">
          <CheckCircle2 className="w-7 h-7 text-green-600" />
          Currículo pronto!
        </DialogTitle>
        <DialogDescription className="text-center">
          Seu currículo foi gerado com sucesso
        </DialogDescription>
      </DialogHeader>

      <div className="py-6 space-y-4">
        <PDFPreviewCard user={user} />

        <ActionButtons
          onDownloadPDF={onDownloadPDF}
          onPreviewPDF={onPreviewPDF}
        />
      </div>
    </>
  )
}

function PDFPreviewCard({ user }: PDFPreviewCardProps) {
  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100 border-2 border-gray-200 rounded-lg p-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-20 bg-white border-2 border-gray-300 rounded shadow-sm flex items-center justify-center">
          <FileText className="w-8 h-8 text-[#0d4a5f]" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900">
            curriculo-{user?.name?.toLowerCase().replace(/\s+/g, '-')}
            .pdf
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            PDF • Pronto para download
          </p>
        </div>
      </div>
    </div>
  )
}

function ActionButtons(props: ActionButtonsProps) {
  const { onDownloadPDF, onPreviewPDF } = props

  return (
    <div className="flex flex-col gap-3">
      <Button
        onClick={onDownloadPDF}
        className="w-full bg-[#f7be16] hover:bg-[#d9a613] text-[#0d4a5f] font-semibold py-6"
      >
        <Download className="w-5 h-5 mr-2" />
        Baixar PDF
      </Button>
      <Button
        variant="outline"
        onClick={onPreviewPDF}
        className="w-full border-2"
      >
        <Eye className="w-5 h-5 mr-2" />
        Visualizar currículo
      </Button>
    </div>
  )
}

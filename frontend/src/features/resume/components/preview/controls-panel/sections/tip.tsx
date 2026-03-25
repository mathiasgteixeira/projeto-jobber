import { Lightbulb } from 'lucide-react'
import { useResumePreviewContext } from '../../../../context'

export function CurriculumControlsPanelTip() {
  const { isEditMode } = useResumePreviewContext()

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
      <p className="text-xs text-blue-800 flex items-start gap-2">
        <Lightbulb className="w-4 h-4 shrink-0 text-yellow-500 mt-0.5" />

        <span>
          <strong>Dica:</strong>{' '}
          {isEditMode
            ? 'Clique nos campos de texto para editá-los diretamente.'
            : 'O PDF gerado será formatado profissionalmente e pronto para envio a recrutadores.'}
        </span>
      </p>
    </div>
  )
}

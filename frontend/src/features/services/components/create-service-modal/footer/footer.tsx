import { Loader2 } from 'lucide-react'
import { ModalMode } from '../../../types'
import { LABELS } from '../constants'

type ModalServiceFooterProps = {
  onClose: () => void
  isPublishing: boolean
  mode: ModalMode
}

export function ModalServiceFooter(props: ModalServiceFooterProps) {
  const { onClose, isPublishing, mode } = props

  const renderButtonLabel = () => {
    if (isPublishing) {
      return (
        <>
          <Loader2 className="w-4 h-4 animate-spin" /> Publicando...
        </>
      )
    }
    if (mode === ModalMode.EDIT) return LABELS.button.edit
    return LABELS.button.create
  }
  return (
    <div className="flex shrink-0 items-center justify-between gap-4 border-t border-gray-100 pt-4">
      <button
        type="button"
        onClick={onClose}
        className="flex-1 h-12 bg-white border border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-50 transition-colors"
      >
        Cancelar
      </button>
      <button
        type="submit"
        disabled={isPublishing}
        className="flex-1 h-12 bg-[#FFC107] border-none rounded-lg text-black font-bold hover:bg-[#FFB300] transition-colors shadow-sm disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
      >
        {renderButtonLabel()}
      </button>
    </div>
  )
}

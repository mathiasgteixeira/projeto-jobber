import { DialogFooter } from '@/shared/components/ui/dialog'
import { Button } from '@/shared'
import { APPLICATION_MODAL_LABELS } from '../constants'

type ApplicationModalFooterActionsProps = {
  onCancel: () => void
  onSubmit: () => void
  isSubmitting: boolean
  isEditMode?: boolean
}
export function ApplicationModalFooterActions(
  props: ApplicationModalFooterActionsProps
) {
  const { onCancel, onSubmit, isSubmitting, isEditMode } = props

  const getButtonLabel = () => {
    if (isEditMode) return APPLICATION_MODAL_LABELS.button.edit
    return APPLICATION_MODAL_LABELS.button.create
  }

  return (
    <DialogFooter className="gap-3 sm:gap-3">
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        className="border-gray-300"
      >
        Cancelar
      </Button>

      <Button
        type="button"
        onClick={onSubmit}
        className="bg-[#f7be16] hover:bg-[#d9a613] text-[#0d4a5f] font-semibold"
        disabled={isSubmitting}
      >
        {getButtonLabel()}
      </Button>
    </DialogFooter>
  )
}

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/shared/components/ui/dialog'
import { Button } from '@/shared/components/ui/button'

type ConfirmCandidateModalProps = {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export function ConfirmCandidateModal(props: ConfirmCandidateModalProps) {
  const { isOpen, onClose, onConfirm } = props

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-112.5">
        <DialogHeader>
          <DialogTitle>Confirmar contratação</DialogTitle>
          <DialogDescription className="text-base leading-relaxed pt-2">
            Ao confirmar, você será redirecionado para o pagamento e o serviço
            será iniciado após a confirmação do pagamento. Deseja continuar?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>

          <Button
            type="button"
            className="bg-[#f7be16] hover:bg-[#d9a613] text-[#0d4a5f] font-semibold"
            onClick={onConfirm}
          >
            Confirmar e continuar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

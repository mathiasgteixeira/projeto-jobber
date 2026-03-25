import { AlertCircle } from 'lucide-react'
import { Card } from '@/shared/components/ui/card'
import { CardContent } from '@/shared/components/ui/card'
import { Button } from '@/shared/components/ui/button'

type ActionButtonContractorAwaitingApprovalProps = {
  onConfirmCompletion: () => void
}

export function ActionButtonContractorAwaitingApproval(
  props: ActionButtonContractorAwaitingApprovalProps
) {
  const { onConfirmCompletion } = props

  return (
    <Card className="shadow-sm border-[#f7be16]/30">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3 mb-4">
          <AlertCircle className="w-5 h-5 text-[#f7be16] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-gray-900 mb-1">
              O profissional marcou o trabalho como concluído
            </p>
            <p className="text-sm text-muted-foreground">
              Revise o trabalho entregue e confirme a conclusão para liberar o
              pagamento.
            </p>
          </div>
        </div>
        <Button
          className="w-full bg-[#0d4a5f] hover:bg-[#0b3d4f] text-white font-semibold"
          onClick={onConfirmCompletion}
        >
          Confirmar conclusão
        </Button>
      </CardContent>
    </Card>
  )
}

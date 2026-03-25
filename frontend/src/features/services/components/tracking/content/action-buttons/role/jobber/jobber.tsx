import { Card } from '@/shared/components/ui/card'
import { CardContent } from '@/shared/components/ui/card'
import { AlertCircle, Clock } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'

type ActionButtonJobberInProgressProps = {
  onMarkAsCompleted: () => void
}

export function ActionButtonJobberInProgress(
  props: ActionButtonJobberInProgressProps
) {
  const { onMarkAsCompleted } = props

  return (
    <Card className="shadow-sm border-[#f7be16]/30">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3 mb-4">
          <AlertCircle className="w-5 h-5 text-[#f7be16] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-gray-900 mb-1">
              Trabalho concluído?
            </p>
            <p className="text-sm text-muted-foreground">
              Ao marcar como concluído, o contratante será notificado para
              revisar o trabalho.
            </p>
          </div>
        </div>
        <Button
          className="w-full bg-[#f7be16] hover:bg-[#d9a613] text-[#0d4a5f] font-semibold"
          onClick={onMarkAsCompleted}
        >
          Marcar como concluído
        </Button>
      </CardContent>
    </Card>
  )
}

export function ActionButtonJobberAwaitingPayment() {
  return (
    <Card className="shadow-sm border-amber-200 bg-amber-50/50">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-900 mb-1">
              Aguardando confirmação do contratante
            </p>
            <p className="text-sm text-amber-700">
              O contratante está revisando o trabalho. Você será notificado
              quando houver uma resposta.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

import { Card, CardContent } from '@/shared/components/ui/card'
import { CheckCircle2 } from 'lucide-react'
import { ServiceRole } from '@/features/services/enums'
import { formatCompletedAt } from '@/shared/lib/format/format-deadline'

type CompletedServiceActionButtonsProps = {
  role: ServiceRole
  completedAt: string
}

export function CompletedServiceActionButtons(
  props: CompletedServiceActionButtonsProps
) {
  const { role, completedAt } = props

  return (
    <Card className="shadow-sm border-green-200 bg-green-50/50">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-900 mb-1">
              Serviço finalizado com sucesso!
            </p>

            <p className="text-sm text-green-700 mb-1">
              Concluído em <strong>{formatCompletedAt(completedAt)}</strong>.
            </p>

            <p className="text-sm text-green-700">
              {role === ServiceRole.JOBBER
                ? 'O pagamento será liberado em até 24 horas.'
                : 'Obrigado por usar o Jobber! Você pode avaliar o profissional.'}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

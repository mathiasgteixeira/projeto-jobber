import { CheckCircle2 } from 'lucide-react'

type CheckoutSuccessPageContentInfoProps = {
  name: string
}

export function CheckoutSuccessPageContentInfo(
  props: CheckoutSuccessPageContentInfoProps
) {
  const { name } = props

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 max-w-lg w-full text-left animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <h3 className="font-semibold text-blue-900 mb-3">Próximos passos:</h3>
      <ul className="space-y-2 text-sm text-blue-800">
        <li className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-blue-600" />
          <span>O chat com {name} foi liberado</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-blue-600" />
          <span>Você pode acompanhar o progresso do serviço</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-blue-600" />
          <span>O pagamento será liberado após a conclusão</span>
        </li>
      </ul>
    </div>
  )
}

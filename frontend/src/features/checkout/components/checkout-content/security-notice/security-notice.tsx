import { Lock } from 'lucide-react'

export function SecurityNotice() {
  return (
    <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-lg p-4">
      <Lock className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-green-900">
          Pagamento 100% seguro
        </p>
        <p className="text-xs text-green-700 mt-1">
          Seus dados são criptografados e protegidos. O pagamento será retido
          até a conclusão do serviço.
        </p>
      </div>
    </div>
  )
}

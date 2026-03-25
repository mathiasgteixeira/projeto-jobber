import { Info } from 'lucide-react'

export function InfoBanner() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div className="flex gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-blue-900">
            Você propôs condições diferentes
          </p>
          <p className="text-xs text-blue-700 leading-relaxed">
            O contratante será notificado sobre sua proposta e poderá aceitar ou
            recusar.
          </p>
        </div>
      </div>
    </div>
  )
}

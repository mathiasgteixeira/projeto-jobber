import { DollarSign } from 'lucide-react'
import { formatCurrency } from '@/shared/lib'

type SummaryCardTotalPriceProps = {
  proposedPrice: number
}

export function SummaryCardTotalPrice({
  proposedPrice
}: SummaryCardTotalPriceProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-muted-foreground">Valor total</span>
        <DollarSign className="w-4 h-4 text-[#f7be16]" />
      </div>
      <p className="text-2xl font-bold text-[#0d4a5f]">
        {formatCurrency(proposedPrice)}
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        Pagamento seguro pela plataforma
      </p>
    </div>
  )
}

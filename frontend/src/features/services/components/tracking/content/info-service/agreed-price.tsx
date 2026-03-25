import { formatCurrency } from '@/shared/lib'

type AgreedPriceProps = {
  price: number
}

export function AgreedPrice({ price }: AgreedPriceProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-xs text-muted-foreground mb-1">Valor acordado</p>
      <p className="text-2xl font-bold text-[#0d4a5f]">
        {formatCurrency(price)}
      </p>
    </div>
  )
}

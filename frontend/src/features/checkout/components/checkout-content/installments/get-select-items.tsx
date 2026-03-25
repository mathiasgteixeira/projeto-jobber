import { SelectItem } from '@/shared/components/ui'
import { ReactNode } from 'react'
import { formatCurrency } from '@/shared/lib/format'

const MAX_INSTALLMENTS = 12

export function getSelectItems(price: number) {
  const components: ReactNode[] = []

  const getComponents = () => {
    for (let i = 1; i <= MAX_INSTALLMENTS; i++) {
      const installmentPrice = price / i
      const priceNumber = Number(installmentPrice.toFixed(2))
      const formattedPrice = formatCurrency(priceNumber)

      components.push(
        <SelectItem key={i} value={`${i}`}>
          {i}x de R$ {formattedPrice} sem juros
        </SelectItem>
      )
    }
  }

  getComponents()

  return components
}

import { Label } from '@/shared/components/ui'
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue
} from '@/shared/components/ui/select'
import { getSelectItems } from './get-select-items'

type InstallmentsSectionProps = {
  price: number
  installments: string
  setInstallments: (value: string) => void
  isProcessing: boolean
}

export function InstallmentsSection(props: InstallmentsSectionProps) {
  const { price, installments, setInstallments, isProcessing } = props
  return (
    <div className="space-y-2">
      <Label htmlFor="installments">Parcelamento</Label>
      <Select
        value={installments}
        onValueChange={(value) => setInstallments(value)}
        disabled={isProcessing}
      >
        <SelectTrigger style={{ backgroundColor: 'var(--muted)' }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>{getSelectItems(price)}</SelectContent>
      </Select>
    </div>
  )
}

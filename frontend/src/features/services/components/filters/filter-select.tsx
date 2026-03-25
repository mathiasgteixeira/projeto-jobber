import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/shared/components/ui'
import { LABEL_ALL_SERVICES } from '../../lib'

export type FilterSelectOption = {
  value: string
  label: string
}

type FilterSelectProps = {
  label: string
  value: string
  onValueChange: (value: string) => void
  options: FilterSelectOption[]
  placeholder?: string
}

export function FilterSelect({
  label,
  value,
  onValueChange,
  options,
  placeholder = 'Selecione'
}: FilterSelectProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger style={{ backgroundColor: 'var(--muted)' }}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={LABEL_ALL_SERVICES}>Todos</SelectItem>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

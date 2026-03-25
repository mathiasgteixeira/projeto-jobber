import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import type { SpecificProfessionalExperience } from '../../../types'

const handleNoopInputChange = () => {}

type StartAndEndDateProps = Pick<
  SpecificProfessionalExperience,
  'startDate' | 'endDate' | 'isCurrent'
>

export function StartAndEndDate(props: StartAndEndDateProps) {
  const { startDate, endDate, isCurrent } = props

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <Label className="text-xs text-gray-500">Data de início</Label>
        <Input
          value={startDate || ''}
          placeholder="MM/AAAA"
          onChange={handleNoopInputChange}
        />
      </div>
      {!isCurrent && (
        <div className="space-y-2">
          <Label className="text-xs text-gray-500">Data de término</Label>
          <Input
            value={endDate || ''}
            placeholder="MM/AAAA"
            onChange={handleNoopInputChange}
          />
        </div>
      )}
    </div>
  )
}

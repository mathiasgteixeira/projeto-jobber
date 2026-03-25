import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { RequiredMark } from '@/shared/components/ui'
import type { SpecificProfessionalExperience } from '../../../types'

const handleNoopInputChange = () => {}

type CompanyAndLocationProps = Pick<
  SpecificProfessionalExperience,
  'company' | 'location'
>

export function CompanyAndLocation(props: CompanyAndLocationProps) {
  const { company, location } = props

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <Label className="text-xs text-gray-500">
          Empresa <RequiredMark />
        </Label>
        <Input
          value={company}
          placeholder="Nome da empresa"
          onChange={handleNoopInputChange}
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs text-gray-500">Local</Label>
        <Input
          value={location || ''}
          placeholder="Cidade, Estado ou Remoto"
          onChange={handleNoopInputChange}
        />
      </div>
    </div>
  )
}

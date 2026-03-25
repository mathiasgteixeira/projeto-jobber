import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import type { SpecificProfessionalExperience } from '../../../types'

const handleNoopInputChange = () => {}

type DescriptionProps = Pick<SpecificProfessionalExperience, 'description'>

export function Description(props: DescriptionProps) {
  const { description } = props

  return (
    <div className="space-y-2">
      <Label className="text-xs text-gray-500">Descrição das atividades</Label>
      <Input
        value={description}
        placeholder="Descreva suas principais responsabilidades"
        onChange={handleNoopInputChange}
      />
    </div>
  )
}

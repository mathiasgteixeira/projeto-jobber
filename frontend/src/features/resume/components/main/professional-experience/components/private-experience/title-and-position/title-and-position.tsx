import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import type { SpecificProfessionalExperience } from '../../../types'

const handleNoopInputChange = () => {}

type TitleAndPositionProps = Pick<SpecificProfessionalExperience, 'title'>

export function TitleAndPosition(props: TitleAndPositionProps) {
  const { title } = props

  return (
    <div className="space-y-2">
      <Label className="text-xs text-gray-500">Cargo / Função</Label>
      <Input
        value={title}
        placeholder="Ex: Vendedor"
        onChange={handleNoopInputChange}
      />
    </div>
  )
}

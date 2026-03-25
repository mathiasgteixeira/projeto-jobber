import { Label, Checkbox } from '@/shared/components/ui'
import type { SpecificProfessionalExperience } from '../../../types'

const handleNoopCheckedChange = () => {}

type CurrentExperienceCheckboxProps = Pick<
  SpecificProfessionalExperience,
  'isCurrent'
>

export function CurrentExperienceCheckbox(
  props: CurrentExperienceCheckboxProps
) {
  const { isCurrent } = props
  const checkboxId = 'current-experience'

  return (
    <div className="flex items-center space-x-2">
      <Checkbox
        id={checkboxId}
        checked={isCurrent}
        onCheckedChange={handleNoopCheckedChange}
      />
      <Label
        htmlFor={checkboxId}
        className="text-sm font-normal text-gray-700 cursor-pointer"
      >
        Estou atualmente trabalhando nesta empresa
      </Label>
    </div>
  )
}

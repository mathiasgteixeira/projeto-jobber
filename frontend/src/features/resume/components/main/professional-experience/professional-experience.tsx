import { Card } from '@/shared/components/ui/card'
import { ProfessionalExperienceHeader } from './header'
import { ProfessionalExperienceContent } from './components'

type ProfessionalExperienceProps = {
  isPublic: boolean
  onExperienceCountChange?: (count: number) => void
}

export function ProfessionalExperience(props: ProfessionalExperienceProps) {
  const { isPublic, onExperienceCountChange } = props

  return (
    <Card>
      <ProfessionalExperienceHeader />
      <ProfessionalExperienceContent
        isPublic={isPublic}
        onExperienceCountChange={onExperienceCountChange}
      />
    </Card>
  )
}

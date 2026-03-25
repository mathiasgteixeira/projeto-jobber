import type { SpecificProfessionalExperience } from '../../types'
import { Trash2 } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { CompanyAndLocation } from './company-and-location'
import { TitleAndPosition } from './title-and-position'
import { StartAndEndDate } from './start-and-end-date'
import { CurrentExperienceCheckbox } from './current-experience-checkbox'
import { Description } from './description'

export function PrivateExperience(props: SpecificProfessionalExperience) {
  const {
    title,
    company,
    location,
    description,
    startDate,
    endDate,
    isCurrent
  } = props

  return (
    <>
      <div className="grid gap-2">
        <CompanyAndLocation company={company} location={location} />
        <TitleAndPosition title={title} />
        <StartAndEndDate
          startDate={startDate}
          endDate={endDate}
          isCurrent={isCurrent}
        />
        <CurrentExperienceCheckbox isCurrent={isCurrent} />
        <Description description={description} />
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-2 -top-2 text-gray-400 hover:text-red-500"
        // onClick={() => removeExperience(exp.id)}
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </>
  )
}

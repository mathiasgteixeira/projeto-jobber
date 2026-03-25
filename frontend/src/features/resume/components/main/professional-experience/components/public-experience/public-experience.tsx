import { Badge } from '@/shared/components/ui/badge'
import type { SpecificProfessionalExperience } from '../../types'

export function PublicExperience(props: SpecificProfessionalExperience) {
  const { title, company, location, period, description } = props

  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-bold text-lg">{title}</h4>
          <p className="text-sm text-gray-600 font-medium">{company}</p>
          {location && (
            <p className="text-xs text-gray-500 mt-0.5">{location}</p>
          )}
        </div>
        <Badge variant="outline" className="text-xs font-normal">
          {period}
        </Badge>
      </div>
      <p className="text-sm text-gray-600 mt-2">{description}</p>
    </div>
  )
}

export type ProfessionalExperience = {
  id: string
  title: string
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
  location?: string
  period?: string
  isCurrent?: boolean
}

export type SpecificProfessionalExperience = Pick<
  ProfessionalExperience,
  | 'id'
  | 'title'
  | 'company'
  | 'location'
  | 'period'
  | 'description'
  | 'startDate'
  | 'endDate'
  | 'isCurrent'
>

export type ExperienceFormData = {
  title: string
  company: string
  location: string
  startDate: string
  endDate: string
  description: string
  isCurrent: boolean
}

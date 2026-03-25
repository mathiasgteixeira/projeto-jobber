export type ExperienceFromApi = {
  id: string
  company: string
  location: string | null
  position: string
  startDate: string
  endDate: string | null
  isCurrent: boolean
  description: string | null
  userId: string
  createdAt: string
  updatedAt: string
}

export type CreateExperiencePayload = {
  company: string
  location?: string | null
  position: string
  startDate: string
  isCurrent?: boolean
  endDate?: string | null
  description?: string | null
}

export type UpdateExperiencePayload = {
  company?: string
  location?: string | null
  position?: string
  startDate?: string
  isCurrent?: boolean
  endDate?: string | null
  description?: string | null
}

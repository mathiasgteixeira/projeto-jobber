import { generateResumeInfo } from './ai-generate-resume-info'
import { getAddress } from '@/features/profile/api/address.client'
import { getExperiences } from '../api/experience.client'
import { servicesApi } from '@/features/services/api/services.client'
import { buildResumeData } from './resume-export.mapper'
import type { UserType } from '@/features/auth/types/auth.types'

export async function generateResumeData(user?: UserType | null) {
  const [aiData, address, experiences, myServices] = await Promise.all([
    generateResumeInfo(),
    getAddress(),
    getExperiences(),
    servicesApi.getMyServices()
  ])

  return buildResumeData({
    user,
    aiData,
    address,
    experiences,
    myServices
  })
}

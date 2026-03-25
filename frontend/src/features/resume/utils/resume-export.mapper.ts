import { StatusType } from '@/features/services/enums'
import { formatPhone } from '@/shared/lib'
import type { ResumeData, ResumeExperience } from '../types/types'
import type { ResumeExperienceDescription } from '../api/curriculum.client'
import type { ExperienceFromApi } from '../api/experience.types'
import type { MyService } from '@/features/services/types/service.types'
import type { AiResumeData } from './ai-generate-resume-info'
import type { UserAddress } from '@/features/profile/api/address.client'

function formatDate(date: Date) {
  return date.toLocaleDateString('pt-BR', {
    month: 'short',
    year: 'numeric'
  })
}

type BuildResumeExperiencesParams = {
  experienceDescriptions: ResumeExperienceDescription[]
  experiences: ExperienceFromApi[]
  myServices: MyService[]
}

type BuildResumeDataParams = {
  user?: { name?: string; email?: string; phone?: string } | null
  aiData: AiResumeData
  address: UserAddress | null
  experiences: ExperienceFromApi[]
  myServices: MyService[]
}

function buildResumeExperiences({
  experienceDescriptions,
  experiences,
  myServices
}: BuildResumeExperiencesParams): ResumeExperience[] {
  const completedServices = myServices.filter(
    (service) => service.status === StatusType.COMPLETED
  )

  const serviceIds = new Set(completedServices.map((service) => service.id))

  return experienceDescriptions.map((aiDesc) => {
    if (serviceIds.has(aiDesc.id)) {
      const service = completedServices.find((item) => item.id === aiDesc.id)

      return {
        title: service?.title ?? '',
        company: 'Jobber',
        period: formatDate(
          new Date(service?.completedAt ?? service?.createdAt ?? '')
        ),
        description: aiDesc.description,
        isJobberService: true
      }
    }

    const experience = experiences.find((item) => item.id === aiDesc.id)
    const start = experience?.startDate ? new Date(experience.startDate) : null
    const end = experience?.endDate ? new Date(experience.endDate) : null

    return {
      title: experience?.position ?? '',
      company: experience?.company ?? '',
      period: start
        ? end
          ? `${formatDate(start)} - ${formatDate(end)}`
          : `${formatDate(start)} - Atual`
        : '',
      description: aiDesc.description,
      isJobberService: false
    }
  })
}

export function buildResumeData({
  user,
  aiData,
  address,
  experiences,
  myServices
}: BuildResumeDataParams): ResumeData {
  const location = address ? `${address.city}, ${address.state}` : ''

  return {
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ? formatPhone(user.phone) : '',
    location,
    title: aiData.title,
    summary: aiData.summary,
    skills: aiData.skills,
    experiences: buildResumeExperiences({
      experienceDescriptions: aiData.experienceDescriptions,
      experiences,
      myServices
    })
  }
}

import {
  BASE_URL,
  HEADERS,
  CREDENTIALS,
  Methods,
  getHttpErrorMessage
} from '@/shared/lib/api'

export type ResumeTitleResponse = {
  title: string
}

export type ResumeSummaryResponse = {
  summary: string
}

export type ResumeSkillsResponse = {
  skills: string[]
}

export type ResumeExperienceDescription = {
  id: string
  description: string
}

export type ResumeExperienceResponse = {
  descriptions: ResumeExperienceDescription[]
}

async function parseJsonResponse(response: Response, fallbackMessage: string) {
  if (!response.ok) {
    throw new Error(getHttpErrorMessage(response.status, fallbackMessage))
  }

  const json = await response.json()
  return json.data
}

export async function getResumeTitle(): Promise<ResumeTitleResponse> {
  const response = await fetch(`${BASE_URL}/v1/ai/resume-title`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  return parseJsonResponse(
    response,
    'Falha ao gerar título profissional'
  ) as Promise<ResumeTitleResponse>
}

export async function getResumeSummary(): Promise<ResumeSummaryResponse> {
  const response = await fetch(`${BASE_URL}/v1/ai/resume-summary`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  return parseJsonResponse(
    response,
    'Falha ao gerar resumo profissional'
  ) as Promise<ResumeSummaryResponse>
}

export async function getResumeSkills(): Promise<ResumeSkillsResponse> {
  const response = await fetch(`${BASE_URL}/v1/ai/resume-skills`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  return parseJsonResponse(
    response,
    'Falha ao gerar competências'
  ) as Promise<ResumeSkillsResponse>
}

export async function getResumeExperienceDescriptions(): Promise<ResumeExperienceResponse> {
  const response = await fetch(`${BASE_URL}/v1/ai/resume-experience`, {
    method: Methods.POST,
    headers: HEADERS,
    credentials: CREDENTIALS
  })

  return parseJsonResponse(
    response,
    'Falha ao gerar descrições de experiência'
  ) as Promise<ResumeExperienceResponse>
}

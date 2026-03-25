import {
  getResumeTitle,
  getResumeSummary,
  getResumeSkills,
  getResumeExperienceDescriptions,
  type ResumeExperienceDescription
} from '../api/curriculum.client'

export type AiResumeData = {
  title: string
  summary: string
  skills: string[]
  experienceDescriptions: ResumeExperienceDescription[]
}

export async function generateResumeInfo(): Promise<AiResumeData> {
  const [titleResult, summaryResult, skillsResult, experienceResult] =
    await Promise.all([
      getResumeTitle(),
      getResumeSummary(),
      getResumeSkills(),
      getResumeExperienceDescriptions()
    ])

  return {
    title: titleResult.title,
    summary: summaryResult.summary,
    skills: skillsResult.skills,
    experienceDescriptions: experienceResult.descriptions
  }
}

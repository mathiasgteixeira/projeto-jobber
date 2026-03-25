export type ResumeExperience = {
  title: string
  company: string
  period: string
  description: string
  isJobberService: boolean
}

export type ResumeData = {
  name: string
  title: string
  email: string
  phone: string
  location: string
  summary: string
  skills: string[]
  experiences: ResumeExperience[]
}

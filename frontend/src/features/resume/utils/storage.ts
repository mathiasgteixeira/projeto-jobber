import { ResumeData } from '../types'

const RESUME_DATA_KEY = 'resumeData'

export function setResumeDataInStorage(data: ResumeData) {
  localStorage.setItem(RESUME_DATA_KEY, JSON.stringify(data))
}

export function getResumeDataFromStorage() {
  const data = localStorage.getItem(RESUME_DATA_KEY)
  return data ? JSON.parse(data) : null
}

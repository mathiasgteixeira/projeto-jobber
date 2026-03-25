import { format, isValid, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { ExperienceFromApi } from '@/features/resume/api/experience.types'
import type { ProfessionalExperience } from './types'

/**
 * Formata período para exibição: "jan/2020 - dez/2021" ou "jan/2020 - Atual"
 */
export function formatPeriod(
  startDate: string,
  endDate: string | null,
  isCurrent: boolean
): string {
  try {
    const start = parseISO(startDate)
    if (!isValid(start)) return startDate
    const startStr = format(start, 'MMM/yyyy', { locale: ptBR })
    if (isCurrent) return `${startStr} - Atual`
    if (!endDate) return startStr
    const end = parseISO(endDate)
    if (!isValid(end)) return startStr
    return `${startStr} - ${format(end, 'MMM/yyyy', { locale: ptBR })}`
  } catch {
    return startDate
  }
}

export function toDisplayExperience(
  exp: ExperienceFromApi
): ProfessionalExperience {
  const period = formatPeriod(exp.startDate, exp.endDate, exp.isCurrent)
  return {
    id: exp.id,
    title: exp.position,
    company: exp.company,
    position: exp.position,
    startDate: exp.startDate,
    endDate: exp.endDate ?? '',
    description: exp.description ?? '',
    location: exp.location ?? undefined,
    period,
    isCurrent: exp.isCurrent
  }
}

import { PROPOSED_DEADLINE_VALIDATION } from './constants'

type ValidateProposedDeadlineTimeParams = {
  time: string
  getDate: () => string
  maxDeadlineDate?: string
  maxDeadlineTime?: string
}

export function validateProposedDeadlineTime(
  params: ValidateProposedDeadlineTimeParams
): string | true {
  const { time, getDate, maxDeadlineDate, maxDeadlineTime } = params

  const date = getDate()

  if (date?.trim() && !time?.trim()) {
    return PROPOSED_DEADLINE_VALIDATION.timeRequiredWhenDate
  }

  if (date?.trim() && time?.trim() && maxDeadlineDate && maxDeadlineTime) {
    const proposed = new Date(`${date}T${time}:00`).getTime()
    const serviceEnd = new Date(
      `${maxDeadlineDate}T${maxDeadlineTime}:00`
    ).getTime()
    if (proposed > serviceEnd)
      return PROPOSED_DEADLINE_VALIDATION.afterServiceDeadline
  }

  return true
}

export function getProposedDeadlineRequiredRule(isRequired?: boolean): {
  required?: string
} {
  if (!isRequired) return {}
  return {
    required: PROPOSED_DEADLINE_VALIDATION.deadlineRequired
  }
}

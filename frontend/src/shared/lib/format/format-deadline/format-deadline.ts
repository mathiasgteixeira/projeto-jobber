import { format, isValid, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export const formatDeadline = (dateString: string) => {
  try {
    if (dateString.includes('-') || dateString.includes('/')) {
      const date = parseISO(dateString)
      if (isValid(date)) {
        if (dateString.includes('T') || dateString.includes(':'))
          return `Até ${format(date, "d 'de' MMM 'às' HH:mm", { locale: ptBR })}`

        return `Até ${format(date, "d 'de' MMM", { locale: ptBR })}`
      }
    }
    return dateString
  } catch (error) {
    console.error(`Error formatting deadline: ${error}`)
    return dateString
  }
}

export const formatCompletedAt = (dateString: string) => {
  try {
    const date = parseISO(dateString)
    if (isValid(date))
      return format(date, "d 'de' MMM 'às' HH:mm", { locale: ptBR })
  } catch (error) {
    console.error(`Error formatting completed at: ${error}`)
    return dateString
  }
}

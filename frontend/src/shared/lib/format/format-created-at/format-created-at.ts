import { differenceInDays, format, isToday, isValid, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

/**
 * Formata uma data ISO (ex: createdAt) para exibição em pt-BR.
 * Ex: "2026-02-10T21:16:35.679Z" → "10 de fev. de 2026 às 21:16"
 */
export const formatCreatedAt = (dateString: string): string => {
  try {
    const date = parseISO(dateString)
    if (!isValid(date)) return dateString
    return format(date, "d 'de' MMM 'de' yyyy 'às' HH:mm", { locale: ptBR })
  } catch {
    return dateString
  }
}

/**
 * Formata uma data ISO para "Criado hoje" ou "Criado há X dia(s)".
 */
export const formatCreatedAtAgo = (dateString: string): string => {
  try {
    const date = parseISO(dateString)
    if (!isValid(date)) return dateString

    const days = differenceInDays(new Date(), date)

    if (isToday(date) || days === 0) return 'Criado hoje'

    return days === 1 ? 'Criado há 1 dia' : `Criado há ${days} dias`
  } catch {
    return dateString
  }
}

import { format, isValid, parseISO } from 'date-fns'

/**
 * Formata uma data ISO (ex: data de nascimento) para exibição em pt-BR: dd/MM/yyyy.
 * Ex: "2003-03-31T00:00:00.000Z" → "31/03/2003"
 */
export const formatISOToBrazilianDate = (dateString: string): string => {
  try {
    const date = parseISO(dateString)
    if (!isValid(date)) return dateString
    return format(date, 'dd/MM/yyyy')
  } catch {
    return dateString
  }
}

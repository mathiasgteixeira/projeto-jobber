import { format, isValid, parseISO } from 'date-fns'

export function toDateInputValue(dateString: string): string {
  if (!dateString || !dateString.trim()) return ''

  const date = parseISO(dateString.trim())

  if (!isValid(date)) return ''
  return format(date, 'yyyy-MM-dd')
}

/**
 * Formata data ISO ou YYYY-MM-DD para exibição em input no padrão MM/yyyy (ex: 01/2020).
 */
export function formatISOToMonthInput(dateString: string): string {
  if (!dateString || !dateString.trim()) return ''
  try {
    const date = parseISO(dateString.trim().slice(0, 10))
    if (!isValid(date)) return dateString.trim().slice(0, 7) ?? ''
    return format(date, 'MM/yyyy')
  } catch {
    return ''
  }
}

/**
 * Converte valor digitado no padrão MM/yyyy ou MM/yy para ISO (YYYY-MM-01).
 * Aceita apenas números e barras; retorna string vazia se inválido.
 */
export function parseMonthInputToISO(value: string): string {
  const cleaned = value.replace(/\D/g, '')
  if (cleaned.length === 4) {
    const mm = cleaned.slice(0, 2)
    const yy = cleaned.slice(2)
    const month = parseInt(mm, 10)
    if (month < 1 || month > 12) return ''
    const year = parseInt(yy, 10)
    const fullYear = year < 100 ? (year < 50 ? 2000 + year : 1900 + year) : year
    return `${fullYear}-${mm}-01`
  }
  if (cleaned.length === 6) {
    const mm = cleaned.slice(0, 2)
    const yyyy = cleaned.slice(2)
    const month = parseInt(mm, 10)
    if (month < 1 || month > 12) return ''
    const year = parseInt(yyyy, 10)
    if (year < 1900 || year > 2100) return ''
    return `${year}-${mm}-01`
  }
  return ''
}

export function isoToTimeInputValue(isoString?: string): string {
  if (!isoString) return ''

  const date = new Date(isoString)
  if (isNaN(date.getTime())) return ''

  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })
}

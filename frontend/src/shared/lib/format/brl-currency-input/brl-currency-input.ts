/**
 * Formata número para exibição em input no padrão brasileiro (ex.: 1500.5 → "1.500,50").
 */
export function formatNumberToBrlCurrencyInput(value: number): string {
  if (!Number.isFinite(value)) return ''
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value)
}

/**
 * Converte string digitada com máscara pt-BR (milhares . e decimais ,) em número.
 * Retorna null se vazio ou inválido.
 */
export function parseBrlCurrencyInputToNumber(display: string): number | null {
  const t = display.trim()
  if (t === '' || t === ',') return null
  const normalized = t.replace(/\./g, '').replace(',', '.')
  const n = Number(normalized)
  return Number.isFinite(n) ? n : null
}

export function normalizeBrlCurrencyFormValue(
  value: number | string | null | undefined
): number | null {
  if (value === '' || value === null || value === undefined) return null
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null
  }
  return parseBrlCurrencyInputToNumber(value)
}

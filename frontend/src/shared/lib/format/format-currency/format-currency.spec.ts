import { formatCurrency } from './format-currency'

function normalizeCurrencySpaces(value: string): string {
  return value.replace(/[\u00A0\u202F]/g, ' ')
}

describe('formatCurrency', () => {
  it('should format currency', () => {
    expect(normalizeCurrencySpaces(formatCurrency(1000))).toBe('R$ 1.000,00')
  })

  it('should format currency with two decimals', () => {
    expect(normalizeCurrencySpaces(formatCurrency(1000.5))).toBe('R$ 1.000,50')
  })

  it('should format zero value', () => {
    expect(normalizeCurrencySpaces(formatCurrency(0))).toBe('R$ 0,00')
  })

  it('should format negative values', () => {
    expect(normalizeCurrencySpaces(formatCurrency(-1000.5))).toBe(
      '-R$ 1.000,50'
    )
  })

  it('should round to two decimal places', () => {
    expect(normalizeCurrencySpaces(formatCurrency(1000.567))).toBe(
      'R$ 1.000,57'
    )
  })

  it('should format large values with thousands separators', () => {
    expect(normalizeCurrencySpaces(formatCurrency(1234567.89))).toBe(
      'R$ 1.234.567,89'
    )
  })
})

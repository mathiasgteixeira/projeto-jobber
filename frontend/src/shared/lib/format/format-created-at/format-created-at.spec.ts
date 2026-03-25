import { formatCreatedAt, formatCreatedAtAgo } from './format-created-at'

describe('formatCreatedAt', () => {
  it('should format ISO date with Z (UTC) to pt-BR with date and time', () => {
    const result = formatCreatedAt('2026-02-10T21:16:35.679Z')
    expect(result).toMatch(/\d+ de \w+ de 2026 às \d{2}:\d{2}/)
  })

  it('should format ISO date to pt-BR pattern', () => {
    const result = formatCreatedAt('2025-02-04T14:30:00.000Z')
    expect(result).toMatch(/\d+ de \w+ de 2025 às \d{2}:\d{2}/)
  })

  it('should return original string for invalid date', () => {
    expect(formatCreatedAt('invalid')).toBe('invalid')
    expect(formatCreatedAt('')).toBe('')
  })

  it('should include month and year in output', () => {
    const result = formatCreatedAt('2025-03-01T12:00:00.000Z')
    expect(result).toMatch(/ de \w+ de 2025 /)
  })
})

describe('formatCreatedAtAgo', () => {
  it('should return "Criado hoje" when date is today', () => {
    const today = new Date()
    const iso = today.toISOString()
    expect(formatCreatedAtAgo(iso)).toBe('Criado hoje')
  })

  it('should return "Criado há 1 dia" when date is yesterday', () => {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    expect(formatCreatedAtAgo(yesterday.toISOString())).toBe('Criado há 1 dia')
  })

  it('should return "Criado há N dias" when date is N days ago', () => {
    const fiveDaysAgo = new Date()
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5)
    expect(formatCreatedAtAgo(fiveDaysAgo.toISOString())).toBe(
      'Criado há 5 dias'
    )
  })

  it('should return original string for invalid date', () => {
    expect(formatCreatedAtAgo('invalid')).toBe('invalid')
    expect(formatCreatedAtAgo('')).toBe('')
  })
})

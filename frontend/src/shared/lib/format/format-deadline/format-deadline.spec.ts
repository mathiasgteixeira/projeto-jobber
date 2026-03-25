import { formatDeadline } from './format-deadline'

describe('formatDeadline', () => {
  it('should format ISO date without time (date only)', () => {
    const result = formatDeadline('2025-02-04')
    expect(result).toBe('Até 4 de fev')
  })

  it('should format ISO date with time (date and time)', () => {
    const result = formatDeadline('2025-02-04T14:30:00')
    expect(result).toBe('Até 4 de fev às 14:30')
  })

  it('should format ISO date with time using space and colon', () => {
    const result = formatDeadline('2025-02-04 09:15:00')
    expect(result).toMatch(/^Até \d+ de \w+ às \d{2}:\d{2}$/)
  })

  it('should return original string when it does not contain - or /', () => {
    expect(formatDeadline('não é data')).toBe('não é data')
    expect(formatDeadline('')).toBe('')
  })

  it('should return original string for invalid date with -', () => {
    const result = formatDeadline('2025-13-45')
    expect(result).toBe('2025-13-45')
  })

  it('should return original string for string that is not valid ISO date', () => {
    const result = formatDeadline('04/02/2025')
    expect(result).toBe('04/02/2025')
  })

  it('should format first day of month correctly', () => {
    const result = formatDeadline('2025-03-01')
    expect(result).toBe('Até 1 de mar')
  })

  it('should format last day of month correctly', () => {
    const result = formatDeadline('2025-01-31')
    expect(result).toBe('Até 31 de jan')
  })
})

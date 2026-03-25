import { formatStreet } from './format-street'

describe('formatStreet', () => {
  it('should join publicPlace, number and complement with comma', () => {
    const result = formatStreet({
      publicPlace: 'Rua das Flores',
      number: 123,
      complement: 'Apto 45'
    })
    expect(result).toBe('Rua das Flores, 123, Apto 45')
  })

  it('should omit complement when null', () => {
    const result = formatStreet({
      publicPlace: 'Av. Brasil',
      number: 1000,
      complement: null
    })
    expect(result).toBe('Av. Brasil, 1000')
  })

  it('should omit complement when undefined', () => {
    const result = formatStreet({
      publicPlace: 'Rua Principal',
      number: 1
    })
    expect(result).toBe('Rua Principal, 1')
  })

  it('should omit complement when empty string', () => {
    const result = formatStreet({
      publicPlace: 'Rua X',
      number: 5,
      complement: ''
    })
    expect(result).toBe('Rua X, 5')
  })

  it('should trim complement before adding', () => {
    const result = formatStreet({
      publicPlace: 'Rua Y',
      number: 10,
      complement: '  Sala 2  '
    })
    expect(result).toBe('Rua Y, 10, Sala 2')
  })

  it('should omit complement when only whitespace', () => {
    const result = formatStreet({
      publicPlace: 'Rua Z',
      number: 7,
      complement: '   '
    })
    expect(result).toBe('Rua Z, 7')
  })
})

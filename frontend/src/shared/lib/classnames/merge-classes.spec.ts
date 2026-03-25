import { cn } from './merge-classes'

describe('cn', () => {
  it('should merge simple classes', () => {
    const result = cn('text-red-500', 'bg-blue-500')
    expect(result).toBe('text-red-500 bg-blue-500')
  })

  it('should remove duplicate classes', () => {
    const result = cn('text-red-500', 'text-red-500')
    expect(result).toBe('text-red-500')
  })

  it('should resolve Tailwind class conflicts', () => {
    const result = cn('p-4', 'p-8')
    expect(result).toBe('p-8')
  })

  it('should resolve Tailwind color conflicts', () => {
    const result = cn('bg-red-500', 'bg-blue-500')
    expect(result).toBe('bg-blue-500')
  })

  it('should handle falsy values', () => {
    const result = cn('text-red-500', null, undefined, false, '', 'bg-blue-500')
    expect(result).toBe('text-red-500 bg-blue-500')
  })

  it('should accept conditional classes with objects', () => {
    const result = cn('base-class', {
      'active-class': true,
      'inactive-class': false
    })
    expect(result).toBe('base-class active-class')
  })

  it('should accept class arrays', () => {
    const result = cn(['text-red-500', 'bg-blue-500'])
    expect(result).toBe('text-red-500 bg-blue-500')
  })

  it('should accept multiple mixed arguments', () => {
    const result = cn(
      'base-class',
      ['array-class-1', 'array-class-2'],
      { 'conditional-class': true },
      'final-class'
    )
    expect(result).toBe(
      'base-class array-class-1 array-class-2 conditional-class final-class'
    )
  })

  it('should return empty string when no classes are provided', () => {
    const result = cn()
    expect(result).toBe('')
  })

  it('should return empty string when only falsy values are provided', () => {
    const result = cn(null, undefined, false, '')
    expect(result).toBe('')
  })

  it('should resolve multiple Tailwind conflicts', () => {
    const result = cn('p-4 m-2 text-red-500', 'p-8 text-blue-500')
    expect(result).toBe('m-2 p-8 text-blue-500')
  })

  it('should handle Tailwind responsive classes', () => {
    const result = cn('text-sm', 'md:text-base', 'lg:text-lg')
    expect(result).toBe('text-sm md:text-base lg:text-lg')
  })

  it('should resolve conflicts in responsive classes', () => {
    const result = cn('md:p-4', 'md:p-8')
    expect(result).toBe('md:p-8')
  })
})

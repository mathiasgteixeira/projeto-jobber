import { Code, Megaphone, Monitor, Briefcase } from 'lucide-react'
import { getTypeServiceIcon } from '../get-type-service-icon'

describe('getTypeServiceIcon', () => {
  it('returns Megaphone for Marketing (avoids false positive with "ti" in "marketing")', () => {
    expect(getTypeServiceIcon('Marketing')).toBe(Megaphone)
    expect(getTypeServiceIcon('marketing')).toBe(Megaphone)
    expect(getTypeServiceIcon('MARKETING')).toBe(Megaphone)
  })

  it('returns Monitor for Suporte de TI', () => {
    expect(getTypeServiceIcon('Suporte de TI')).toBe(Monitor)
    expect(getTypeServiceIcon('suporte de ti')).toBe(Monitor)
    expect(getTypeServiceIcon('SUPORTE_TI')).toBe(Monitor)
  })

  it('returns Code for Desenvolvimento de Software', () => {
    expect(getTypeServiceIcon('Desenvolvimento de Software')).toBe(Code)
    expect(getTypeServiceIcon('DESENVOLVIMENTO_SOFTWARE')).toBe(Code)
  })

  it('returns Briefcase for types without specific icon (Administrativo, Serviços Gerais)', () => {
    expect(getTypeServiceIcon('Administrativo')).toBe(Briefcase)
    expect(getTypeServiceIcon('Serviços Gerais')).toBe(Briefcase)
  })
})

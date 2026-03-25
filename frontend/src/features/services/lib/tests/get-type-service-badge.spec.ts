import { getTypeServiceBadgeStyle } from '../get-type-service-badge'

describe('getTypeServiceBadgeStyle', () => {
  it('returns tech style (blue) for Desenvolvimento de Software and Suporte de TI', () => {
    const tech = {
      variant: 'outline' as const,
      className: 'border-blue-200 bg-blue-50 text-blue-800'
    }
    expect(getTypeServiceBadgeStyle('Desenvolvimento de Software')).toEqual(
      tech
    )
    expect(getTypeServiceBadgeStyle('desenvolvimento de software')).toEqual(
      tech
    )
    expect(getTypeServiceBadgeStyle('Suporte de TI')).toEqual(tech)
    expect(getTypeServiceBadgeStyle('SUPORTE_TI')).toEqual(tech)
  })

  it('returns creative style (violet) for Design, Edição de Vídeo and Redação', () => {
    const creative = {
      variant: 'outline' as const,
      className: 'border-violet-200 bg-violet-50 text-violet-800'
    }
    expect(getTypeServiceBadgeStyle('Design')).toEqual(creative)
    expect(getTypeServiceBadgeStyle('Edição de Vídeo')).toEqual(creative)
    expect(getTypeServiceBadgeStyle('Redação')).toEqual(creative)
    expect(getTypeServiceBadgeStyle('EDICAO_VIDEO')).toEqual(creative)
  })

  it('returns business style (amber) for Marketing and Consultoria', () => {
    const business = {
      variant: 'outline' as const,
      className: 'border-amber-200 bg-amber-50 text-amber-800'
    }
    expect(getTypeServiceBadgeStyle('Marketing')).toEqual(business)
    expect(getTypeServiceBadgeStyle('marketing')).toEqual(business)
    expect(getTypeServiceBadgeStyle('Consultoria')).toEqual(business)
  })

  it('returns secondary (general) for Administrativo, Serviços Gerais, Logística and others', () => {
    const general = { variant: 'secondary' as const, className: '' }
    expect(getTypeServiceBadgeStyle('Administrativo')).toEqual(general)
    expect(getTypeServiceBadgeStyle('Serviços Gerais')).toEqual(general)
    expect(getTypeServiceBadgeStyle('Logística')).toEqual(general)
    expect(getTypeServiceBadgeStyle('Construção')).toEqual(general)
    expect(getTypeServiceBadgeStyle('Limpeza')).toEqual(general)
    expect(getTypeServiceBadgeStyle('Eventos')).toEqual(general)
  })

  it('returns secondary with empty className for empty or whitespace input', () => {
    expect(getTypeServiceBadgeStyle('')).toEqual({
      variant: 'secondary',
      className: ''
    })
    expect(getTypeServiceBadgeStyle('   ')).toEqual({
      variant: 'secondary',
      className: ''
    })
  })
})

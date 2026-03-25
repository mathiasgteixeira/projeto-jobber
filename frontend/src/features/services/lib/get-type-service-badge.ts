const TECH_KEYWORDS = [
  'desenvolvimento',
  'software',
  'programação',
  'desenvolvimento_software',
  'suporte_ti',
  'suporte de ti',
  'suporte ti'
]

const CREATIVE_KEYWORDS = [
  'design',
  'gráfico',
  'ui',
  'ux',
  'edição',
  'video',
  'vídeo',
  'audiovisual',
  'edicao_video',
  'redação',
  'redacao',
  'escrita',
  'texto',
  'conteúdo'
]

const BUSINESS_KEYWORDS = [
  'marketing',
  'publicidade',
  'consultoria',
  'assessoria'
]

function matchesGroup(value: string, keywords: string[]): boolean {
  const lower = value.toLowerCase()
  return keywords.some((kw) => lower.includes(kw))
}

export type TypeServiceBadgeStyle = {
  variant: 'secondary' | 'outline'
  className: string
}

export function getTypeServiceBadgeStyle(
  typeServiceNameOrLabel: string
): TypeServiceBadgeStyle {
  const value = typeServiceNameOrLabel.trim()

  const defaultReturn = {
    variant: 'secondary',
    className: ''
  } satisfies TypeServiceBadgeStyle

  if (!value) return defaultReturn

  if (matchesGroup(value, TECH_KEYWORDS))
    return {
      variant: 'outline',
      className: 'border-blue-200 bg-blue-50 text-blue-800'
    }

  if (matchesGroup(value, CREATIVE_KEYWORDS))
    return {
      variant: 'outline',
      className: 'border-violet-200 bg-violet-50 text-violet-800'
    }

  if (matchesGroup(value, BUSINESS_KEYWORDS))
    return {
      variant: 'outline',
      className: 'border-amber-200 bg-amber-50 text-amber-800'
    }

  return defaultReturn
}

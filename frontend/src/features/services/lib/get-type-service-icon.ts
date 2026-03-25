import {
  Code,
  LucideIcon,
  Monitor,
  Palette,
  Video,
  Megaphone,
  Lightbulb,
  Languages,
  FileText,
  Truck,
  HardHat,
  Wrench,
  Zap,
  TreeDeciduous,
  Sparkles,
  Home,
  GraduationCap,
  Calendar,
  Hash
} from 'lucide-react'
import { Briefcase } from 'lucide-react'

type IconConfig = {
  keywords: string[]
  icon: LucideIcon
}

const SERVICE_ICON_MAP: IconConfig[] = [
  {
    keywords: [
      'desenvolvimento',
      'software',
      'programação',
      'desenvolvimento_software'
    ],
    icon: Code
  },
  {
    keywords: ['suporte_ti', 'suporte de ti', 'suporte ti'],
    icon: Monitor
  },
  {
    keywords: ['design', 'gráfico', 'ui', 'ux'],
    icon: Palette
  },
  {
    keywords: ['edição', 'video', 'vídeo', 'audiovisual', 'edicao_video'],
    icon: Video
  },
  {
    keywords: ['marketing', 'publicidade'],
    icon: Megaphone
  },
  {
    keywords: ['consultoria', 'assessoria'],
    icon: Lightbulb
  },
  {
    keywords: ['tradução', 'traducao', 'idioma'],
    icon: Languages
  },
  {
    keywords: ['redação', 'redacao', 'escrita', 'texto', 'conteúdo'],
    icon: FileText
  },
  {
    keywords: ['logística', 'logistica'],
    icon: Truck
  },
  {
    keywords: ['construção', 'construcao'],
    icon: HardHat
  },
  {
    keywords: ['manutenção', 'manutencao'],
    icon: Wrench
  },
  {
    keywords: ['elétrica', 'eletrica'],
    icon: Zap
  },
  {
    keywords: ['jardinagem'],
    icon: TreeDeciduous
  },
  {
    keywords: ['limpeza'],
    icon: Sparkles
  },
  {
    keywords: ['doméstico', 'domestico', 'servicos_domesticos'],
    icon: Home
  },
  {
    keywords: ['ensino'],
    icon: GraduationCap
  },
  {
    keywords: ['eventos'],
    icon: Calendar
  },
  {
    keywords: ['redes sociais', 'social media'],
    icon: Hash
  }
]

export function getTypeServiceIcon(typeServiceNameOrLabel: string): LucideIcon {
  const value = typeServiceNameOrLabel.toLowerCase()

  const match = SERVICE_ICON_MAP.find((config) =>
    config.keywords.some((keyword) => value.includes(keyword))
  )

  return match?.icon ?? Briefcase
}

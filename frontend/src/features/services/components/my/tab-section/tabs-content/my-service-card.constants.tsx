import { StatusType } from '@/features/services/enums'
import { CheckCircle2, Loader2, FileCheck, CircleDot } from 'lucide-react'

const blueCard =
  'border-l-4 border-l-blue-500 bg-blue-50/20 hover:shadow-md hover:bg-blue-50/30'
const purpleCard =
  'border-l-4 border-l-purple-500 bg-purple-50/20 hover:shadow-md hover:bg-purple-50/30'

export const MY_SERVICE_CARD_STYLES: Record<
  StatusType,
  { card: string; footer: string; contentMuted: boolean }
> = {
  [StatusType.OPEN]: {
    card: 'border-l-4 border-l-teal-500 bg-teal-50/20 hover:shadow-md hover:bg-teal-50/30',
    footer: 'bg-teal-50/30',
    contentMuted: false
  },
  [StatusType.IN_PROGRESS]: {
    card: blueCard,
    footer: 'bg-blue-50/30',
    contentMuted: false
  },
  [StatusType.WAITING_APPROVAL]: {
    card: purpleCard,
    footer: 'bg-purple-50/30',
    contentMuted: false
  },
  [StatusType.WAITING_PAYMENT]: {
    card: purpleCard,
    footer: 'bg-amber-100',
    contentMuted: false
  },
  [StatusType.COMPLETED]: {
    card: 'border-l-4 border-l-green-500 bg-green-50/20 hover:shadow-md hover:bg-green-50/30',
    footer: 'bg-green-50/30',
    contentMuted: true
  }
}

export const MY_SERVICE_CARD_ICONS: Partial<
  Record<StatusType, React.ReactNode>
> = {
  [StatusType.OPEN]: (
    <CircleDot className="w-4 h-4 text-teal-600" aria-hidden />
  ),
  [StatusType.IN_PROGRESS]: (
    <Loader2 className="w-4 h-4 text-blue-600 animate-spin" aria-hidden />
  ),
  [StatusType.WAITING_APPROVAL]: (
    <FileCheck className="w-4 h-4 text-purple-600" aria-hidden />
  ),
  [StatusType.WAITING_PAYMENT]: (
    <FileCheck className="w-4 h-4 text-amber-600" aria-hidden />
  ),
  [StatusType.COMPLETED]: (
    <CheckCircle2 className="w-4 h-4 text-green-600" aria-hidden />
  )
}

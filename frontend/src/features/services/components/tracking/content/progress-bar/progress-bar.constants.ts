export enum StepStatus {
  COMPLETED = 'completed',
  CURRENT = 'current',
  UPCOMING = 'upcoming'
}

export const progressBarStepStyles: Record<
  StepStatus,
  { map: string; text: string; labelColor: string }
> = {
  [StepStatus.COMPLETED]: {
    map: 'bg-[#0d4a5f] border-[#0d4a5f]',
    text: 'text-[#0d4a5f]',
    labelColor: 'text-gray-900'
  },
  [StepStatus.CURRENT]: {
    map: 'bg-[#f7be16] border-[#f7be16]',
    text: 'text-[#0d4a5f]',
    labelColor: 'text-gray-900'
  },
  [StepStatus.UPCOMING]: {
    map: 'bg-white border-gray-300',
    text: 'text-gray-400',
    labelColor: 'text-gray-400'
  }
}

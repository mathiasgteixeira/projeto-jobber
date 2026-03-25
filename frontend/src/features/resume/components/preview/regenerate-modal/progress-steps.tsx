import { Loader2, CheckCircle2, Search, Brain, PenTool } from 'lucide-react'

import { type Step, StepStatus } from './regenerate-modal.types'

const STEPS = [
  {
    id: 'analysis',
    label: 'Analisando experiências passadas...',
    icon: Search
  },
  {
    id: 'skills',
    label: 'Identificando competências principais...',
    icon: Brain
  },
  { id: 'summary', label: 'Escrevendo resumo profissional...', icon: PenTool }
] as const satisfies readonly Step[]

export const TOTAL_STEPS = STEPS.length

type ProgressStepsProps = {
  currentStep: number
}

type StepItemProps = {
  step: Step
  status: StepStatus
}

export function ProgressSteps({ currentStep }: ProgressStepsProps) {
  return (
    <div className="space-y-3">
      {STEPS.map((step, index) => (
        <StepItem
          key={step.id}
          step={step}
          status={getStepStatus(index, currentStep)}
        />
      ))}
    </div>
  )
}

function getStepStatus(index: number, currentStep: number): StepStatus {
  if (index < currentStep) return StepStatus.COMPLETED
  if (index === currentStep) return StepStatus.ACTIVE
  return StepStatus.PENDING
}

function StepItem({ step, status }: StepItemProps) {
  const Icon = step.icon

  return (
    <div
      className={cn(
        'flex items-center gap-3 transition-all duration-500',
        status === 'pending' && 'opacity-30'
      )}
    >
      <div className="w-6 h-6 flex items-center justify-center shrink-0">
        <StepIcon status={status} Icon={Icon} />
      </div>

      <span className={getTextClass(status)}>{step.label}</span>
    </div>
  )
}

function StepIcon({
  status,
  Icon
}: {
  status: StepStatus
  Icon: React.ElementType
}) {
  if (status === 'completed') {
    return (
      <CheckCircle2 className="w-5 h-5 text-green-500 animate-in fade-in zoom-in duration-300" />
    )
  }

  if (status === 'active') {
    return <Loader2 className="w-5 h-5 text-[#7e22ce] animate-spin" />
  }

  return <Icon className="w-5 h-5 text-gray-300" />
}

function getTextClass(status: StepStatus) {
  switch (status) {
    case StepStatus.COMPLETED:
      return 'text-sm text-green-700 font-medium transition-colors duration-300'
    case StepStatus.ACTIVE:
      return 'text-sm text-[#7e22ce] font-medium transition-colors duration-300'
    case StepStatus.PENDING:
      return 'text-sm text-gray-400 transition-colors duration-300'
  }
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

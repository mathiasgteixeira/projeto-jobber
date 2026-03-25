import { Card } from '@/shared/components/ui/card'
import { CardContent } from '@/shared/components/ui/card'
import { CheckCircle2 } from 'lucide-react'
import { progressBarSteps } from '../../../../constants'
import { progressBarStepStyles, StepStatus } from './progress-bar.constants'
type ServiceTrackingStep = {
  key: string
  label: string
}

type ServiceTrackingProgressBarProps = {
  currentStepIndex: number
}

type ProgressLineProps = ServiceTrackingProgressBarProps

export function ServiceTrackingProgressBar(
  props: ServiceTrackingProgressBarProps
) {
  const { currentStepIndex } = props

  const getStepStatus = (index: number): StepStatus => {
    if (index < currentStepIndex) return StepStatus.COMPLETED
    if (index === currentStepIndex) return StepStatus.CURRENT
    return StepStatus.UPCOMING
  }

  const renderStep = (step: ServiceTrackingStep, index: number) => {
    const stepStatus = getStepStatus(index)
    const styles = progressBarStepStyles[stepStatus]

    const renderIcon = () => {
      if (stepStatus === StepStatus.COMPLETED)
        return <CheckCircle2 className="w-6 h-6 text-white" />

      return (
        <span className={`text-sm font-bold ${styles.text}`}>{index + 1}</span>
      )
    }

    return (
      <div key={step.key} className="flex flex-col items-center">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${styles.map}`}
        >
          {renderIcon()}
        </div>
        <span
          className={`mt-2 text-xs md:text-sm font-medium text-center ${styles.labelColor}`}
        >
          {step.label}
        </span>
      </div>
    )
  }

  return (
    <Card className="mb-8 shadow-md">
      <CardContent className="pt-8 pb-6">
        <div className="relative">
          <ProgressLine currentStepIndex={currentStepIndex} />

          <div className="relative flex justify-between">
            {progressBarSteps.map((step, index) => {
              return renderStep(step, index)
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ProgressLine({ currentStepIndex }: ProgressLineProps) {
  return (
    <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200">
      <div
        className="h-full bg-[#0d4a5f] transition-all duration-500"
        style={{
          width: `${(currentStepIndex / (progressBarSteps.length - 1)) * 100}%`
        }}
      />
    </div>
  )
}

import { RegisterStepType } from '@/features/auth/enums'

export function ProgressIndicator({
  registerStep
}: {
  registerStep: RegisterStepType
}) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-center gap-2 mb-4">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
            registerStep === RegisterStepType.FIRST
              ? 'bg-primary text-white'
              : 'bg-green-500 text-white'
          }`}
        >
          {registerStep === RegisterStepType.SECOND
            ? '✓'
            : `${RegisterStepType.FIRST}`}
        </div>
        <div
          className={`h-1 w-16 ${registerStep === RegisterStepType.SECOND ? 'bg-green-500' : 'bg-gray-200'}`}
        />
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
            registerStep === RegisterStepType.SECOND
              ? 'bg-primary text-white'
              : 'bg-gray-200 text-gray-500'
          }`}
        >
          {RegisterStepType.SECOND}
        </div>
      </div>
    </div>
  )
}

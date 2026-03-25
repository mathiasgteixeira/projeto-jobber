'use client'

import { TabsContent } from '@/shared/components/ui'
import { RegisterStepType, TabType } from '@/features/auth/enums'
import { ProgressIndicator } from './progress-indicator'
import { FirstStep } from './first-step'
import { SecondStep } from './second-step'
import { useRegisterFlow } from './hooks'

type RegisterTabProps = {
  onBackToLogin?: () => void
}

export function RegisterTab({ onBackToLogin }: RegisterTabProps) {
  const {
    registerStep,
    firstStepData,
    secondStepData,
    setSecondStepData,
    step1Error,
    handleFirstStepNext,
    handleBackToStep1,
    handleRegisterError
  } = useRegisterFlow()

  return (
    <TabsContent value={TabType.REGISTER}>
      <ProgressIndicator registerStep={registerStep} />
      {registerStep === RegisterStepType.FIRST && (
        <FirstStep
          onNext={handleFirstStepNext}
          onBackToLogin={onBackToLogin}
          initialData={firstStepData ?? undefined}
          externalErrors={step1Error?.fieldErrors}
          externalErrorMessage={step1Error?.message}
        />
      )}
      {registerStep === RegisterStepType.SECOND && firstStepData && (
        <SecondStep
          firstStepData={firstStepData}
          initialStep2Data={secondStepData ?? undefined}
          onStep2DataChange={setSecondStepData}
          onBack={handleBackToStep1}
          onRegisterError={handleRegisterError}
        />
      )}
    </TabsContent>
  )
}

import { useFormContext } from 'react-hook-form'

import { RequiredMark } from '@/shared/components/ui'
import { STYLES } from '../constants'

import { AiBoxHeader } from './header'
import { AiBoxTextarea } from './textarea'
import { AiBoxButton } from './button'
import { AiBoxDescription } from './description'
import { AiMainIcon } from './main-icon'

type ModalServiceAiProps = {
  aiOpen: boolean
  setAiOpen: (aiOpen: boolean) => void
  aiPrompt: string
  setAiPrompt: (aiPrompt: string) => void
  isGenerating: boolean
  handleGenerateAIDescription: () => void
}

export function ModalServiceAi(props: ModalServiceAiProps) {
  const {
    aiOpen,
    setAiOpen,
    aiPrompt,
    setAiPrompt,
    isGenerating,
    handleGenerateAIDescription
  } = props

  const {
    register,
    formState: { errors }
  } = useFormContext()

  return (
    <div className="space-y-1 relative">
      <div className="flex items-center gap-2">
        <label className={STYLES.label}>
          Descrição detalhada <RequiredMark />
        </label>

        <div className="relative">
          <AiMainIcon setAiOpen={setAiOpen} aiOpen={aiOpen} />

          {aiOpen && (
            <div className="absolute z-50 top-8 left-0 w-80 p-4 bg-white rounded-xl shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
              <div className="space-y-4">
                <AiBoxHeader />

                <AiBoxTextarea
                  aiPrompt={aiPrompt}
                  setAiPrompt={setAiPrompt}
                  isGenerating={isGenerating}
                />

                <AiBoxButton
                  handleGenerateAIDescription={handleGenerateAIDescription}
                  isGenerating={isGenerating}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <AiBoxDescription register={register} errors={errors} />
    </div>
  )
}

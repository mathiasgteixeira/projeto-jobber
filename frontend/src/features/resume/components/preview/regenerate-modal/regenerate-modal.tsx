'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from '@/shared/components/ui/dialog'
import { Sparkles } from 'lucide-react'
import { useResumePreviewContext } from '../../../context'
import { ProgressSteps } from './progress-steps'
import { TypingResult } from './typing-result'
import { ModalPhase } from './regenerate-modal.types'
import { useRegenerateModalState } from '../../../hooks/use-regenerate-modal'

export function RegenerateModal() {
  const { data, isRegenerating } = useResumePreviewContext()

  const { currentStep, phase, isOpen, handleTypingComplete, handleOpenChange } =
    useRegenerateModalState({ isRegenerating })

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-center gap-2 text-center text-2xl text-[#0d4a5f]">
            <Sparkles className="h-6 w-6 text-[#7e22ce]" />
            {phase === ModalPhase.DONE
              ? 'Resumo atualizado!'
              : 'Gerando novo resumo'}
          </DialogTitle>

          <DialogDescription className="text-center">
            {phase === ModalPhase.DONE
              ? 'Seu resumo profissional foi atualizado com sucesso.'
              : 'Estamos analisando suas experiências para criar uma versão mais profissional.'}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <ProgressSteps currentStep={currentStep} />

          {phase === ModalPhase.TYPING && (
            <TypingResult
              text={data.summary}
              onComplete={handleTypingComplete}
            />
          )}

          {phase === ModalPhase.DONE && (
            <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 animate-in fade-in duration-300">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-green-700">
                Novo resumo
              </p>
              <p className="text-sm leading-relaxed text-gray-700">
                {data.summary}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

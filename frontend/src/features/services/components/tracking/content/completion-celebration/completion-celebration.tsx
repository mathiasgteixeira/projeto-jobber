'use client'

import { useEffect } from 'react'
import { Trophy } from 'lucide-react'
import { playVictorySound } from '@/shared/lib'

const CELEBRATION_DURATION_MS = 1500

type CompletionCelebrationProps = {
  onComplete: () => void
}

export function CompletionCelebration({
  onComplete
}: CompletionCelebrationProps) {
  useEffect(() => {
    playVictorySound()
  }, [])

  useEffect(() => {
    const timer = setTimeout(onComplete, CELEBRATION_DURATION_MS)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
      aria-live="polite"
      aria-label="Serviço concluído"
    >
      <div className="flex flex-col items-center gap-6 text-center px-4">
        <div className="w-28 h-28 bg-[#f7be16]/20 rounded-full flex items-center justify-center animate-in zoom-in duration-500 border-4 border-[#f7be16]/50">
          <Trophy className="w-16 h-16 text-[#f7be16]" />
        </div>
        <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0d4a5f]">
            Serviço concluído!
          </h2>
          <p className="text-base text-gray-200 max-w-sm">
            Que tal avaliar essa experiência? Sua opinião ajuda a melhorar nossa
            comunidade.
          </p>
        </div>
      </div>
    </div>
  )
}

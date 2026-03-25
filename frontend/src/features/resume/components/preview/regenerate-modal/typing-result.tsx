import { useEffect, useState } from 'react'

type TypingResultProps = {
  text: string
  onComplete: () => void
}

const CHARS_PER_TICK = 2
const TICK_MS = 15

export function TypingResult({ text, onComplete }: TypingResultProps) {
  const [charIndex, setCharIndex] = useState(0)
  const isTyping = charIndex < text.length

  useEffect(() => {
    if (!isTyping) {
      onComplete()
      return
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => Math.min(prev + CHARS_PER_TICK, text.length))
    }, TICK_MS)

    return () => clearTimeout(timer)
  }, [charIndex, text.length, isTyping, onComplete])

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <p className="text-xs font-medium text-[#7e22ce] uppercase tracking-wider mb-2">
        Novo resumo
      </p>
      <p className="text-sm text-gray-700 leading-relaxed">
        {text.slice(0, charIndex)}
        {isTyping && (
          <span className="inline-block w-0.5 h-4 bg-[#7e22ce] ml-0.5 align-middle animate-pulse" />
        )}
      </p>
    </div>
  )
}

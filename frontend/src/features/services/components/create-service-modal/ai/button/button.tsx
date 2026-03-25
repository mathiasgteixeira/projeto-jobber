import { Loader2, Sparkles } from 'lucide-react'

type AiBoxButtonProps = {
  handleGenerateAIDescription: () => void
  isGenerating: boolean
}

export function AiBoxButton(props: AiBoxButtonProps) {
  const { handleGenerateAIDescription, isGenerating } = props

  const renderButtonLabel = () => {
    if (isGenerating) {
      return (
        <>
          <Loader2 className="w-4 h-4 animate-spin" /> Gerando...
        </>
      )
    }
    return (
      <>
        <Sparkles className="w-4 h-4" /> Gerar descrição
      </>
    )
  }
  return (
    <button
      type="button"
      onClick={handleGenerateAIDescription}
      disabled={isGenerating}
      className="w-full h-10 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold rounded-lg flex items-center justify-center gap-2"
    >
      {renderButtonLabel()}
    </button>
  )
}

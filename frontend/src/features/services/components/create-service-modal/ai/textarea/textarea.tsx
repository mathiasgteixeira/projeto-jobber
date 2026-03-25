type AiBoxTextareaProps = {
  aiPrompt: string
  setAiPrompt: (aiPrompt: string) => void
  isGenerating: boolean
}

export function AiBoxTextarea(props: AiBoxTextareaProps) {
  const { aiPrompt, setAiPrompt, isGenerating } = props

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-gray-700">
        O que você precisa?
      </label>
      <textarea
        placeholder="Ex: criar um site responsivo para minha empresa"
        value={aiPrompt}
        onChange={(e) => setAiPrompt(e.target.value)}
        rows={3}
        className="w-full p-3 text-sm rounded-lg border border-gray-200 focus:ring-1 focus:ring-purple-400 outline-none resize-none"
        disabled={isGenerating}
      />
    </div>
  )
}

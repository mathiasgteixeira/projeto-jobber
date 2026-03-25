import { Sparkles } from 'lucide-react'

export function AiBoxHeader() {
  return (
    <div>
      <h4 className="font-semibold text-sm mb-1 flex items-center gap-2 text-gray-800">
        <Sparkles className="w-4 h-4 text-purple-500" />
        Auxílio com IA
      </h4>
      <p className="text-xs text-gray-500">
        Deixe a IA te ajudar a criar a descrição do serviço.
      </p>
    </div>
  )
}

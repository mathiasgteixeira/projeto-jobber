import { Sparkles } from 'lucide-react'

type AiMainIconProps = {
  setAiOpen: (aiOpen: boolean) => void
  aiOpen: boolean
}

export function AiMainIcon(props: AiMainIconProps) {
  const { setAiOpen, aiOpen } = props

  const classNames =
    'w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center hover:scale-110 transition-transform shadow-sm'

  return (
    <button
      type="button"
      onClick={() => setAiOpen(!aiOpen)}
      className={classNames}
      title="Auxílio com IA"
    >
      <Sparkles className="w-3.5 h-3.5 text-white" />
    </button>
  )
}

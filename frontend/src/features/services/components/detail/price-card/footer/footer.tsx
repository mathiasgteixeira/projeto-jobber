import { CardFooter } from '@/shared/components/ui/card'
import { Button } from '@/shared/components/ui/button'
import { CheckCircle2, MessageCircle, XCircle } from 'lucide-react'

type FooterProps = {
  isOwner: boolean
  hasApplied: boolean
  isRejected?: boolean
  onApply: () => void
  onEditService: () => void
}

export function Footer(props: FooterProps) {
  const {
    isOwner,
    hasApplied,
    isRejected = false,
    onApply,
    onEditService
  } = props

  const getApplyButtonContent = () => {
    if (isRejected) {
      return {
        className:
          'w-full text-base py-6 font-semibold shadow-lg transition-all bg-red-100 text-red-800 border border-red-200 cursor-not-allowed',
        label: (
          <>
            <XCircle className="mr-2 h-5 w-5" /> Candidatura Recusada
          </>
        )
      }
    }
    if (hasApplied) {
      return {
        className:
          'w-full text-base py-6 font-semibold shadow-lg transition-all bg-green-600 hover:bg-green-700 text-white',
        label: (
          <>
            <CheckCircle2 className="mr-2 h-5 w-5" /> Candidatura Enviada
          </>
        )
      }
    }
    return {
      className:
        'w-full text-base py-6 font-semibold shadow-lg transition-all bg-[#f7be16] hover:bg-[#d9a613] text-white hover:scale-[1.02]',
      label: 'Candidatar-se agora'
    }
  }

  const applyButton = getApplyButtonContent()

  return (
    <CardFooter className="flex flex-col items-stretch gap-3 pt-0">
      {isOwner ? (
        <Button
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-200"
          onClick={onEditService}
        >
          Editar serviço
        </Button>
      ) : (
        <Button
          className={applyButton.className}
          onClick={onApply}
          disabled={hasApplied || isRejected}
        >
          {applyButton.label}
        </Button>
      )}

      {!isOwner && !isRejected && (
        <div className="bg-blue-50 text-blue-800 text-xs p-3 rounded-lg flex gap-2 items-start w-full">
          <MessageCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p>
            O chat com o contratante será liberado assim que sua proposta for
            aceita.
          </p>
        </div>
      )}
    </CardFooter>
  )
}

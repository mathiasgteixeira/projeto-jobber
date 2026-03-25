import { UserType } from '@/features/auth/types/auth.types'
import { Button } from '@/shared/components/ui/button'
import { CheckoutSuccessPageContentHeader } from './header'
import { CheckoutSuccessPageContentInfo } from './info'

type CheckoutSuccessPageContentProps = {
  selectedCandidate: UserType
  onGoToTracking: () => void
}

export function CheckoutSuccessPageContent(
  props: CheckoutSuccessPageContentProps
) {
  const { selectedCandidate, onGoToTracking } = props

  const { name } = selectedCandidate

  return (
    <div className="lg:col-span-3 flex flex-col items-center justify-center text-center space-y-6">
      <CheckoutSuccessPageContentHeader name={name} />

      <CheckoutSuccessPageContentInfo name={name} />

      <Button
        onClick={onGoToTracking}
        className="bg-[#f7be16] hover:bg-[#d9a613] text-[#0d4a5f] font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all animate-in fade-in slide-in-from-bottom-8 duration-1000"
      >
        Ir para acompanhamento do serviço
      </Button>
    </div>
  )
}

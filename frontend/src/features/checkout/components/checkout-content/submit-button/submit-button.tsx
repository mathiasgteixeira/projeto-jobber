import { Button } from '@/shared/components'
import { Loader2 } from 'lucide-react'

type CheckoutSubmitButtonProps = {
  isProcessing: boolean
}
export function CheckoutSubmitButton({
  isProcessing
}: CheckoutSubmitButtonProps) {
  const renderButtonLabel = () => {
    if (isProcessing)
      return (
        <>
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          Processando pagamento...
        </>
      )

    return <>Confirmar pagamento</>
  }
  return (
    <>
      <Button
        type="submit"
        disabled={isProcessing}
        className="w-full bg-[#f7be16] hover:bg-[#d9a613] text-[#0d4a5f] font-bold text-lg py-6 shadow-lg hover:shadow-xl transition-all"
      >
        {renderButtonLabel()}
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        Ao confirmar, você concorda com os{' '}
        <a href="#" className="text-[#0d4a5f] hover:underline">
          termos de serviço
        </a>{' '}
        e{' '}
        <a href="#" className="text-[#0d4a5f] hover:underline">
          política de pagamento
        </a>
      </p>
    </>
  )
}

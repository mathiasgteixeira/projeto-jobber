import { CheckCircle2 } from 'lucide-react'

type CheckoutSuccessPageContentHeaderProps = {
  name: string
}

export function CheckoutSuccessPageContentHeader(
  props: CheckoutSuccessPageContentHeaderProps
) {
  const { name } = props

  return (
    <>
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-in zoom-in duration-500">
        <CheckCircle2 className="w-14 h-14 text-green-600" />
      </div>

      <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h1 className="text-3xl md:text-4xl font-bold text-[#0d4a5f]">
          Pagamento realizado com sucesso!
        </h1>
        <p className="text-lg text-gray-600 max-w-md mx-auto">
          O serviço foi iniciado com{' '}
          <span className="font-semibold text-[#0d4a5f]">{name}</span>.
        </p>
      </div>
    </>
  )
}

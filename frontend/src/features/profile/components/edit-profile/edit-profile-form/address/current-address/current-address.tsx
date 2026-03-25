import { Home } from 'lucide-react'

type CurrentAddressProps = {
  street: string
  city: string
  state: string
  zipCode: string
}

export function CurrentAddress(props: CurrentAddressProps) {
  const { street, city, state, zipCode } = props
  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
      <div className="flex items-start gap-3">
        <div className="bg-white p-2 rounded-full shadow-sm text-primary">
          <Home className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-medium text-gray-900">Endereço cadastrado</h3>
          {street ? (
            <div className="text-sm text-gray-600 mt-1 space-y-1">
              <p>{street}</p>
              <p>
                {city} - {state}
              </p>
              <p className="text-xs text-gray-400 mt-2">CEP: {zipCode}</p>
            </div>
          ) : (
            <p className="text-sm text-gray-500 mt-1 italic">
              Nenhum endereço cadastrado
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

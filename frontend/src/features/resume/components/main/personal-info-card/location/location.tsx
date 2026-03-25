import { Input } from '@/shared/components/ui/input'
import { MapPin } from 'lucide-react'
import { Label } from '@/shared/components/ui/label'

const NO_ADDRESS_LABEL = 'Sem endereço cadastrado'

type LocationFieldProps = {
  isPublic: boolean
  city?: string | null
  state?: string | null
}

export function LocationField(props: LocationFieldProps) {
  const { isPublic, city, state } = props
  const cityStr = city?.trim()
  const stateStr = state?.trim()
  const hasLocation = Boolean(cityStr && stateStr)
  const displayText = hasLocation ? `${cityStr}, ${stateStr}` : NO_ADDRESS_LABEL

  const renderLocation = () => {
    if (isPublic)
      return (
        <div className="flex items-center gap-2 py-2 text-gray-700">
          <MapPin className="h-4 w-4 text-gray-500 shrink-0" />
          <span className={!hasLocation ? 'text-muted-foreground' : ''}>
            {displayText}
          </span>
        </div>
      )

    return (
      <>
        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
        <Input
          defaultValue={displayText}
          className="pl-9 bg-gray-50"
          disabled
        />
      </>
    )
  }
  return (
    <div className="space-y-2">
      <Label>Cidade/Estado</Label>
      <div className="relative">{renderLocation()}</div>
    </div>
  )
}

import { Edit, MapPin } from 'lucide-react'
import { Button } from '@/shared'

type EditAddressHeaderProps = {
  onEditClick?: () => void
}

export function EditAddressHeader({ onEditClick }: EditAddressHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b pb-2">
      <h2 className="text-lg font-semibold flex items-center gap-2 text-primary">
        <MapPin className="w-5 h-5" />
        Endereço
      </h2>

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="text-primary border-primary/20 hover:bg-primary/5"
        onClick={onEditClick}
      >
        <Edit className="w-4 h-4 mr-2" />
        Editar endereço
      </Button>
    </div>
  )
}

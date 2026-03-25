import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'

type CompleteNameFieldProps = {
  isPublic: boolean
  name: string
}

export function CompleteNameField(props: CompleteNameFieldProps) {
  const { isPublic, name } = props

  const renderName = () => {
    if (isPublic) return <div className="text-lg font-medium py-2">{name}</div>
    return <Input defaultValue={name} className="bg-gray-50" disabled />
  }

  return (
    <div className="space-y-2">
      <Label>Nome Completo</Label>
      {renderName()}
    </div>
  )
}

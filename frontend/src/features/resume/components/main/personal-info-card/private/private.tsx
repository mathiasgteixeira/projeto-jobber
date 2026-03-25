import { Input } from '@/shared/components/ui/input'
import { Mail, Phone } from 'lucide-react'
import { Label } from '@/shared/components/ui/label'
import { formatPhone } from '@/shared/lib'

type PrivateFieldsProps = {
  isPublic: boolean
  email: string
  phone: string
}

export function PrivateFields(props: PrivateFieldsProps) {
  const { isPublic, email, phone } = props

  if (isPublic) return null

  return (
    <>
      <div className="space-y-2">
        <Label>E-mail</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
          <Input defaultValue={email} className="pl-9 bg-gray-50" disabled />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Telefone</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            defaultValue={formatPhone(phone)}
            className="pl-9 bg-gray-50"
            disabled
          />
        </div>
      </div>
    </>
  )
}

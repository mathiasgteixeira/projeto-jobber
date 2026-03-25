'use client'

import { Calendar, FileText, Mail, Phone } from 'lucide-react'
import { formatISOToBrazilianDate, formatCpf, formatPhone } from '@/shared/lib'
import { ActionsSection } from '../actions-section'

type PersonalInformationProps = {
  email: string
  phone: string
  birthdate: string
  cpf: string
  onResume: () => void
  onLogout: () => void
}

export function PersonalInformation(props: PersonalInformationProps) {
  const { email, phone, birthdate, cpf, onResume, onLogout } = props

  return (
    <div className="p-6 space-y-4">
      <h3 className="font-semibold text-lg mb-4">Informações Pessoais</h3>

      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
        <Mail className="w-5 h-5 text-primary flex-shrink-0" />
        <div>
          <p className="text-sm text-muted-foreground">Email</p>
          <p className="font-medium">{email}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
        <Phone className="w-5 h-5 text-primary flex-shrink-0" />
        <div>
          <p className="text-sm text-muted-foreground">Telefone</p>
          <p className="font-medium">{formatPhone(phone)}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
        <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
        <div>
          <p className="text-sm text-muted-foreground">Data de nascimento</p>
          <p className="font-medium">{formatISOToBrazilianDate(birthdate)}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
        <FileText className="w-5 h-5 text-primary flex-shrink-0" />
        <div>
          <p className="text-sm text-muted-foreground">CPF</p>
          <p className="font-medium">{formatCpf(cpf)}</p>
        </div>
      </div>

      <ActionsSection onResume={onResume} onLogout={onLogout} />
    </div>
  )
}

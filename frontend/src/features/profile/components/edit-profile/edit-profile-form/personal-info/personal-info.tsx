import { Calendar, FileText, Mail, Phone, UserIcon } from 'lucide-react'
import { formatISOToBrazilianDate, formatCpf } from '@/shared/lib'
import {
  InputWithLabelAndIcon,
  MaskedInput,
  usePhoneMask
} from '@/shared/components/forms'
import { useFormContext } from 'react-hook-form'

import { ERROR_MESSAGES } from './constants'

type PersonalInfoProps = {
  name: string
  email: string
  cpf: string
  birthDate: string
}

export function PersonalInfo({
  name,
  email,
  cpf,
  birthDate
}: PersonalInfoProps) {
  const validatePhone = (value: string): true | string => {
    const digits = value.replace(/\D/g, '')

    if (digits.length < 10) return ERROR_MESSAGES.PHONE_MIN_DIGITS
    if (digits.length > 11) return ERROR_MESSAGES.PHONE_INVALID
    return true
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold flex items-center gap-2 text-primary border-b pb-2">
        <UserIcon className="w-5 h-5" />
        Informações pessoais
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <InputWithLabelAndIcon
            name="name"
            label="Nome completo"
            icon={<UserIcon />}
            disabled
            value={name}
          />
        </div>

        <InputWithLabelAndIcon
          name="email"
          type="email"
          label="Email"
          icon={<Mail />}
          disabled
          value={email}
        />

        <MaskedInput
          label="Telefone"
          fieldName="phone"
          mask={usePhoneMask}
          methods={useFormContext()}
          icon={<Phone />}
          validateInput={validatePhone}
        />

        <InputWithLabelAndIcon
          name="birthDate"
          label="Data de nascimento"
          icon={<Calendar />}
          disabled
          value={formatISOToBrazilianDate(birthDate)}
        />

        <InputWithLabelAndIcon
          name="cpf"
          label="CPF"
          icon={<FileText className="text-muted-foreground/50" />}
          disabled
          value={formatCpf(cpf)}
        />
      </div>
    </div>
  )
}

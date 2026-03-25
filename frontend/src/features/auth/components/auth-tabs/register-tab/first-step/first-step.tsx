import { Button } from '@/shared/components/ui'
import {
  FormFieldError,
  InputWithLabel,
  MaskedInput
} from '@/shared/components/forms'
import { FormProvider } from 'react-hook-form'
import {
  useBirthdateMask,
  useCpfMask,
  usePhoneMask
} from '@/shared/components/forms'
import type { RegisterStep1Values } from '../types'
import { useFirstStepForm } from '../hooks'

type FirstStepProps = {
  onNext: (data: RegisterStep1Values) => void
  onBackToLogin?: () => void
  initialData?: RegisterStep1Values
  externalErrors?: Record<string, string>
}

export function FirstStep({
  onNext,
  onBackToLogin,
  initialData,
  externalErrors
}: FirstStepProps) {
  const { methods, onSubmit } = useFirstStepForm({
    initialData,
    externalErrors
  })

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(() => onSubmit(onNext))}
        className="space-y-4 pb-16 md:pb-0"
      >
        <div className="mb-4">
          <h3 className="font-semibold text-lg">Crie sua conta</h3>
          <p className="text-sm text-muted-foreground">
            Etapa 1 de 2 — Informações pessoais
          </p>
        </div>
        <div className="space-y-2">
          <InputWithLabel
            id="name"
            type="text"
            placeholder="Seu nome"
            label="Nome completo"
          />
          <FormFieldError message={methods.formState.errors.name?.message} />
        </div>
        <div className="space-y-2">
          <MaskedInput
            label="CPF"
            mask={useCpfMask}
            methods={methods}
            fieldName="cpf"
          />
        </div>
        <div className="space-y-2">
          <MaskedInput
            label="Telefone"
            mask={usePhoneMask}
            methods={methods}
            fieldName="phone"
          />
        </div>
        <div className="space-y-2">
          <MaskedInput
            label="Data de nascimento"
            mask={useBirthdateMask}
            methods={methods}
            fieldName="birthDate"
          />
        </div>
        <div className="hidden md:flex gap-2 pt-2">
          <Button
            type="button"
            className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => onBackToLogin?.()}
          >
            Voltar para login
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Continuar
          </Button>
        </div>
        <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-lg flex gap-2">
          <Button
            type="button"
            className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => onBackToLogin?.()}
          >
            Voltar
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Continuar
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}

import { Button } from '@/shared/components/ui'
import { FormFieldError, InputWithLabel } from '@/shared/components/forms'
import { ArrowLeft } from 'lucide-react'
import { FormProvider } from 'react-hook-form'
import { TermsOfUseCheckbox, TermsOfUseModal } from '../terms-of-use'
import type {
  RegisterStep1Values,
  RegisterStep2Preserved,
  RegisterValidationError
} from '../types'
import { useAuthContext } from '@/features/auth'
import { toRegisterValidationPayload } from '@/features/auth/api'
import { applyStep2FormErrors } from '../utils'
import { useSecondStepForm } from '../hooks'
import { REGISTER_TOAST, REGISTER_VALIDATION_MESSAGES } from '../constants'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

type SecondStepProps = {
  firstStepData: RegisterStep1Values
  initialStep2Data?: RegisterStep2Preserved
  onStep2DataChange?: (data: RegisterStep2Preserved) => void
  onBack: () => void
  onRegisterError: (error: RegisterValidationError) => void
}

export function SecondStep({
  firstStepData,
  initialStep2Data,
  onStep2DataChange,
  onBack,
  onRegisterError
}: SecondStepProps) {
  const { register, loading } = useAuthContext()
  const {
    methods,
    acceptedTerms,
    setAcceptedTerms,
    showTermsModal,
    hasOpenedTerms,
    openTerms,
    acceptTerms,
    closeTerms
  } = useSecondStepForm({ initialStep2Data, onStep2DataChange })

  const handleSubmit = async () => {
    const data = methods.getValues()
    if (data.password !== data.confirmPassword) {
      methods.setError('confirmPassword', {
        type: 'manual',
        message: REGISTER_VALIDATION_MESSAGES.passwordMismatch
      })
      return
    }

    const userData = {
      name: firstStepData.name,
      cpf: firstStepData.cpf.replace(/\D/g, ''),
      phone: firstStepData.phone.replace(/\D/g, ''),
      birthDate: firstStepData.birthDate,
      email: data.email
    }

    try {
      await register({ userData, password: data.password })
      toast.success(REGISTER_TOAST.success.title, {
        description: REGISTER_TOAST.success.description,
        duration: REGISTER_TOAST.success.duration
      })
    } catch (error) {
      const payload = toRegisterValidationPayload(error)
      if (payload) {
        onRegisterError(payload as RegisterValidationError)
        if (payload.step === 2) {
          applyStep2FormErrors(methods, payload.fieldErrors)
        }
      } else {
        toast.error(REGISTER_TOAST.error.title, {
          description: REGISTER_TOAST.error.genericDescription
        })
        console.error(error)
      }
    }
  }

  return (
    <>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(handleSubmit)}
          className="space-y-4 pb-12 md:pb-0"
        >
          <div className="mb-4">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="mb-2 -ml-2"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Voltar
            </Button>
            <h3 className="font-semibold text-lg">Crie sua conta</h3>
            <p className="text-sm text-muted-foreground">
              Etapa 2 de 2 — Dados de acesso
            </p>
          </div>
          <div className="space-y-2">
            <InputWithLabel
              id="email"
              type="email"
              placeholder="seu@email.com"
              label="Email"
            />
            <FormFieldError message={methods.formState.errors.email?.message} />
          </div>
          <div className="space-y-2">
            <InputWithLabel
              id="password"
              type="password"
              placeholder="••••••••"
              label="Senha"
            />
            <FormFieldError
              message={methods.formState.errors.password?.message}
            />
          </div>
          <div className="space-y-2">
            <InputWithLabel
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              label="Confirmar senha"
            />
            <FormFieldError
              message={methods.formState.errors.confirmPassword?.message}
            />
          </div>
          <div className="flex items-center space-x-2">
            <TermsOfUseCheckbox
              acceptedTerms={acceptedTerms}
              setAcceptedTerms={setAcceptedTerms}
              hasOpenedTerms={hasOpenedTerms}
              handleOpenTerms={openTerms}
            />
          </div>
          <div className="hidden md:block">
            <Button
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/90"
              size="lg"
              disabled={!acceptedTerms}
            >
              {loading ? <Loader2 className="w-4 h-4 mr-1" /> : 'Criar conta'}
            </Button>
          </div>
          <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-lg">
            <Button
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/90"
              size="lg"
              disabled={!acceptedTerms}
            >
              {loading ? <Loader2 className="w-4 h-4 mr-1" /> : 'Criar conta'}
            </Button>
          </div>
        </form>
      </FormProvider>
      <TermsOfUseModal
        isOpen={showTermsModal}
        onClose={closeTerms}
        onAccept={acceptTerms}
      />
    </>
  )
}

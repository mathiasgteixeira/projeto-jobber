'use client'

import { BackButton } from '@/features/services'
import Cards from 'react-credit-cards-2'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@/shared/components/ui/card/card'
import { CreditCard } from 'lucide-react'
import { InputWithLabel, InputWithLabelControled } from '@/shared'
import { useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { CreditCardField } from '../../types'
import { formatCardNumber, formatExpiry, formatCvc } from '../../lib/format'
import { InstallmentsSection } from './installments'
import { SecurityNotice } from './security-notice'
import { CheckoutSubmitButton } from './submit-button'
import { ServiceSummaryCard } from '../summary-card'
import type { UserType } from '@/features/auth/types'
import type { CandidatureApi } from '@/features/candidature/api/candidature-api.types'
import { candidatureApi } from '@/features/candidature/api/candidature.client'
import { toast } from 'sonner'
import type { Service } from '@/features/services/types'
import { CandidatureStatus, StatusType } from '@/features/services/enums'
import { useRouter } from 'next/navigation'

export type CardFormProps = {
  number: string
  name: string
  expiry: string
  cvc: string
}

export type CheckoutContentProps = {
  candidate?: UserType | null
  service?: Service | null
  candidature?: CandidatureApi | null
}

export function CheckoutContent({
  candidate: selectedCandidate = null,
  service = null,
  candidature = null
}: CheckoutContentProps = {}) {
  const router = useRouter()

  const cardMethods = useForm<CardFormProps>({
    defaultValues: {
      number: '',
      name: '',
      expiry: '',
      cvc: ''
    }
  })

  const {
    number = '',
    name = '',
    expiry = '',
    cvc = ''
  } = useWatch({
    control: cardMethods.control
  })
  const [focusedField, setFocusedField] = useState<CreditCardField | undefined>(
    undefined
  )

  const [installments, setInstallments] = useState<string>('1')
  const [isProcessing, setIsProcessing] = useState<boolean>(false)

  const onSubmit = async () => {
    if (!candidature || candidature.status !== CandidatureStatus.PENDING) {
      toast.error('Candidatura não encontrada ou já foi processada.')
      return
    }
    setIsProcessing(true)
    try {
      await candidatureApi.updateCandidatureStatus(candidature.id, {
        status: CandidatureStatus.SELECTED
      })
      toast.success('Pagamento confirmado! A candidatura foi aceita.')
      router.push(`/checkout/success?serviceId=${service?.id}`)
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Não foi possível confirmar o pagamento.'
      )
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      <BackButton />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0d4a5f] mb-2">Pagamento</h1>
        <p className="text-muted-foreground">
          Complete o pagamento para iniciar o serviço com{' '}
          {selectedCandidate?.name}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="w-full max-w-md mx-auto perspective-1000">
            <Cards
              number={number}
              expiry={expiry}
              cvc={cvc}
              name={name}
              focused={focusedField as CreditCardField}
            />
          </div>
          <Card className="shadow-md">
            <CardHeader className="border-b bg-gray-50/50">
              <CardTitle className="flex items-center gap-2 text-[#0d4a5f]">
                <CreditCard className="w-5 h-5" />
                Dados do cartão
              </CardTitle>
            </CardHeader>

            <CardContent className="p-6">
              <FormProvider {...cardMethods}>
                <form
                  className="space-y-6"
                  onSubmit={cardMethods.handleSubmit(onSubmit)}
                >
                  <div className="space-y-2">
                    <InputWithLabelControled
                      id={CreditCardField.NUMBER}
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="0000 0000 0000 0000"
                      label="Número do cartão"
                      required
                      transform={formatCardNumber}
                      onFocus={() => setFocusedField(CreditCardField.NUMBER)}
                      onBlurAction={() => setFocusedField(undefined)}
                    />
                  </div>
                  <div className="space-y-2">
                    <InputWithLabel
                      id={CreditCardField.NAME}
                      type="text"
                      placeholder="Como está escrito no cartão"
                      label="Nome no cartão"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <InputWithLabelControled
                        id={CreditCardField.EXPIRY}
                        type="text"
                        inputMode="numeric"
                        placeholder="MM/AA"
                        label="Validade"
                        required
                        transform={formatExpiry}
                        onFocus={() => setFocusedField(CreditCardField.EXPIRY)}
                        onBlurAction={() => setFocusedField(undefined)}
                      />
                    </div>
                    <div className="space-y-2">
                      <InputWithLabelControled
                        id={CreditCardField.CVC}
                        type="text"
                        inputMode="numeric"
                        placeholder="000"
                        label="CVV"
                        required
                        transform={formatCvc}
                        onFocus={() => setFocusedField(CreditCardField.CVC)}
                        onBlurAction={() => setFocusedField(undefined)}
                      />
                    </div>
                  </div>

                  <InstallmentsSection
                    price={Number(candidature?.proposedPrice)}
                    installments={installments}
                    setInstallments={setInstallments}
                    isProcessing={isProcessing}
                  />

                  <SecurityNotice />

                  <CheckoutSubmitButton isProcessing={isProcessing} />
                </form>
              </FormProvider>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {service && selectedCandidate && (
            <ServiceSummaryCard
              service={{
                ...service,
                status: StatusType.WAITING_PAYMENT
              }}
              selectedCandidate={selectedCandidate}
              proposedPrice={candidature?.proposedPrice}
            />
          )}
        </div>
      </div>
    </main>
  )
}

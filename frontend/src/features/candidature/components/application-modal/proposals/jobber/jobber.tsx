import { useCallback, useEffect, useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { useFormContext, useWatch } from 'react-hook-form'

import { ProposalField } from './proposal-field'
import { InputType } from '@/features/services/enums'
import { DateTimeFields, useCurrencyMask } from '@/shared/components/forms'
import {
  toDateInputValue,
  formatNumberToBrlCurrencyInput,
  parseBrlCurrencyInputToNumber
} from '@/shared/lib/format'
import {
  validateProposedDeadlineTime,
  getProposedDeadlineRequiredRule
} from './proposed-deadline-validation'

type JobberProposalFormValues = {
  proposedPrice: number
  proposedDeadlineDate: string
  proposedDeadlineTime: string
}

type JobberProposalProps = {
  maxDeadlineDate?: string
  maxDeadlineTime?: string
  isDeadlineRequired?: boolean
}

export function JobberProposal(props: JobberProposalProps) {
  const { maxDeadlineDate, maxDeadlineTime, isDeadlineRequired } = props
  return (
    <div>
      <Header />

      <div className="space-y-4">
        <ProposedPriceField />
        <ProposedDeadlineField
          maxDeadlineDate={maxDeadlineDate}
          maxDeadlineTime={maxDeadlineTime}
          isDeadlineRequired={isDeadlineRequired}
        />
      </div>
    </div>
  )
}

function Header() {
  return (
    <div className="flex items-center gap-2 mb-3">
      <AlertCircle className="w-4 h-4 text-[#f7be16]" />
      <h3 className="font-semibold text-sm text-gray-900 uppercase tracking-wide">
        Sua Proposta
      </h3>
    </div>
  )
}

function ProposedPriceField() {
  const { register, control, formState, setValue } =
    useFormContext<JobberProposalFormValues>()
  const proposedPrice = useWatch({
    control,
    name: 'proposedPrice'
  })
  const defaultPrice = Number(formState.defaultValues?.proposedPrice ?? 0)
  const priceChanged = proposedPrice !== defaultPrice

  const [initialDisplay] = useState(() =>
    defaultPrice > 0 ? formatNumberToBrlCurrencyInput(defaultPrice) : ''
  )

  const onAccept = useCallback(
    (display: string) => {
      const num = parseBrlCurrencyInputToNumber(display)
      setValue('proposedPrice', num ?? (0 as number), {
        shouldValidate: true,
        shouldDirty: true
      })
    },
    [setValue]
  )

  const { ref: maskRef } = useCurrencyMask(initialDisplay, onAccept)

  const field = register('proposedPrice', {
    required: 'Informe o valor proposto.',
    min: {
      value: 1,
      message: 'O valor proposto deve ser maior que zero.'
    }
  })

  return (
    <ProposalField
      id="proposed-price"
      label="Valor proposto (R$)"
      required
      inputType={InputType.TEXT}
      inputMode="decimal"
      register={field}
      maskRef={maskRef}
      isChanged={priceChanged}
      changedMessage="Você alterou o valor proposto"
      prefix="R$"
      placeholder="1.500,00"
      error={formState.errors.proposedPrice?.message}
    />
  )
}

function ProposedDeadlineField(props: {
  maxDeadlineDate?: string
  maxDeadlineTime?: string
  isDeadlineRequired?: boolean
}) {
  const { maxDeadlineDate, maxDeadlineTime, isDeadlineRequired } = props
  const { register, control, formState, getValues, setValue } =
    useFormContext<JobberProposalFormValues>()
  const proposedDeadlineDate = useWatch({
    control,
    name: 'proposedDeadlineDate'
  })
  useEffect(() => {
    if (!proposedDeadlineDate?.trim()) {
      setValue('proposedDeadlineTime', '', { shouldValidate: true })
    }
  }, [proposedDeadlineDate, setValue])

  const proposedDeadlineTime = useWatch({
    control,
    name: 'proposedDeadlineTime'
  })
  const defaultDate = String(
    formState.defaultValues?.proposedDeadlineDate ?? ''
  )
  const defaultTime = String(
    formState.defaultValues?.proposedDeadlineTime ?? ''
  )
  const deadlineChanged =
    proposedDeadlineDate !== defaultDate || proposedDeadlineTime !== defaultTime
  const dateError = formState.errors.proposedDeadlineDate?.message
  const timeError = formState.errors.proposedDeadlineTime?.message

  const getTomorrowDateInputValue = (): string => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return toDateInputValue(tomorrow.toISOString())
  }

  return (
    <div className="space-y-2">
      <DateTimeFields
        label={`Data e horário propostos para conclusão${isDeadlineRequired ? '' : ' (opcional)'}`}
        dateRegister={register('proposedDeadlineDate', {
          ...getProposedDeadlineRequiredRule(isDeadlineRequired)
        })}
        timeRegister={register('proposedDeadlineTime', {
          ...getProposedDeadlineRequiredRule(isDeadlineRequired),
          validate: (time) =>
            validateProposedDeadlineTime({
              time,
              getDate: () => getValues('proposedDeadlineDate'),
              maxDeadlineDate,
              maxDeadlineTime
            })
        })}
        dateValue={proposedDeadlineDate}
        dateError={dateError}
        timeError={timeError}
        dateRequired={isDeadlineRequired}
        timeRequired={isDeadlineRequired}
        minDate={getTomorrowDateInputValue()}
        maxDate={maxDeadlineDate}
        maxTime={maxDeadlineTime}
        dateInputId="proposed-deadline-date"
        timeInputId="proposed-deadline-time"
        inputClassName={
          deadlineChanged
            ? 'border-[#f7be16] ring-2 ring-[#f7be16]/20 bg-amber-50/30'
            : undefined
        }
      />
      {deadlineChanged && !dateError && !timeError && (
        <p className="text-xs text-amber-700 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          Você alterou a data/horário de conclusão
        </p>
      )}
    </div>
  )
}

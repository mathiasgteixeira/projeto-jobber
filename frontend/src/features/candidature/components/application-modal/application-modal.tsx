'use client'

import { useEffect, useMemo } from 'react'
import { Dialog, DialogContent } from '@/shared/components/ui/dialog'
import { FormProvider, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { ContractorProposal, JobberProposal } from './proposals'
import { InfoBanner } from './info-banner'
import { ApplicationModalHeader } from './header'
import { ApplicationModalFooterActions } from './footer-actions'
import { candidatureApi } from '@/features/candidature/api/candidature.client'
import { CheckCircle2 } from 'lucide-react'
import { toDateInputValue, isoToTimeInputValue } from '@/shared/lib/format'

export type EditingCandidature = {
  id: string
  proposedPrice: number
  proposedCompletionDate: string | null
}

type ApplicationModalProps = {
  isOpen: boolean
  onClose: () => void
  serviceId: string
  serviceData: {
    startDate: string
    endDate?: string | null
    price: string
  }
  onSuccess: () => void
  editingCandidature?: EditingCandidature | null
}

type ApplicationProposalFormValues = {
  proposedPrice: number
  proposedDeadlineDate: string
  proposedDeadlineTime: string
}

export function ApplicationModal(props: ApplicationModalProps) {
  const {
    isOpen,
    onClose,
    serviceId,
    serviceData,
    onSuccess,
    editingCandidature
  } = props
  const isEditMode = Boolean(editingCandidature?.id)

  const defaultValues = useMemo<ApplicationProposalFormValues>(() => {
    if (editingCandidature) {
      const dateStr = editingCandidature.proposedCompletionDate ?? ''
      return {
        proposedPrice: editingCandidature.proposedPrice,
        proposedDeadlineDate: dateStr ? toDateInputValue(dateStr) : '',
        proposedDeadlineTime: dateStr ? isoToTimeInputValue(dateStr) : ''
      }
    }
    return {
      proposedPrice: Number(serviceData.price),
      proposedDeadlineDate: serviceData.endDate
        ? toDateInputValue(serviceData.endDate)
        : '',
      proposedDeadlineTime: serviceData.endDate
        ? isoToTimeInputValue(serviceData.endDate)
        : ''
    }
  }, [editingCandidature, serviceData.price, serviceData.endDate])

  const methods = useForm<ApplicationProposalFormValues>({
    defaultValues
  })

  useEffect(() => {
    if (isOpen) methods.reset(defaultValues)
  }, [isOpen, defaultValues, methods])

  const hasChanges = methods.formState.isDirty

  const onSubmit = async (data: ApplicationProposalFormValues) => {
    try {
      const hasDeadline =
        data.proposedDeadlineDate?.trim() !== '' &&
        data.proposedDeadlineTime?.trim() !== ''
      const proposedCompletionDate = hasDeadline
        ? new Date(
            `${data.proposedDeadlineDate}T${data.proposedDeadlineTime}:00`
          ).toISOString()
        : undefined

      if (isEditMode && editingCandidature?.id) {
        await candidatureApi.updateCandidatureProposal(editingCandidature.id, {
          proposedPrice: data.proposedPrice,
          proposedCompletionDate: proposedCompletionDate ?? null
        })
        toast.success('Proposta atualizada com sucesso!', {
          icon: <CheckCircle2 className="w-4 h-4" />
        })
      } else {
        await candidatureApi.createCandidature({
          serviceId,
          proposedPrice: data.proposedPrice,
          ...(proposedCompletionDate && { proposedCompletionDate })
        })
        toast.success('Candidatura enviada com sucesso!', {
          icon: <CheckCircle2 className="w-4 h-4" />,
          description:
            'O contratante será notificado e entrará em contato se selecionar seu perfil.'
        })
      }
      onClose()
      onSuccess()
    } catch (err) {
      toast.error((err as Error).message)
    }
  }

  const maxDeadlineDate = serviceData.endDate
    ? toDateInputValue(serviceData.endDate)
    : undefined
  const maxDeadlineTime = serviceData.endDate
    ? isoToTimeInputValue(serviceData.endDate)
    : undefined

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <FormProvider {...methods}>
          <ApplicationModalHeader isEditMode={isEditMode} />

          <ContractorProposal
            originalPrice={defaultValues.proposedPrice}
            originalDeadline={serviceData.endDate ?? ''}
          />

          <JobberProposal
            maxDeadlineDate={maxDeadlineDate}
            maxDeadlineTime={maxDeadlineTime}
            isDeadlineRequired={Boolean(serviceData.endDate)}
          />

          {hasChanges && <InfoBanner />}
        </FormProvider>

        <ApplicationModalFooterActions
          onCancel={onClose}
          onSubmit={methods.handleSubmit(onSubmit)}
          isSubmitting={methods.formState.isSubmitting}
          isEditMode={isEditMode}
        />
      </DialogContent>
    </Dialog>
  )
}

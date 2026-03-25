'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Modal } from '@/shared/components/ui/modal/modal'
import { useForm, FormProvider, type FieldValues } from 'react-hook-form'
import { toast } from 'sonner'
import { playAiGeneratedSound } from '@/shared/lib/sounds'

import {
  servicesApi,
  typeServicesService,
  type TypeServiceItem,
  ApiError
} from '@/features/services/api'

import {
  DEFAULT_FORM_VALUES,
  DESCRIPTION_MIN_LENGTH,
  FormFields,
  VALIDATION_MESSAGES
} from './constants'
import {
  hasValidAddress,
  buildServicePayload,
  buildAddressPayload,
  serviceToFormValues
} from './helpers'
import { Service, ModalMode } from '../../types'
import { ModalServiceTitle } from './title'
import { ModalServiceAi } from './ai'
import { ModalServiceCategory } from './category'
import { ModalServiceDates } from './dates'
import { ModalServicePrice } from './price'
import { ModalServiceLocation } from './location'
import { ModalServiceFooter } from './footer'
import { LABELS } from './constants'
import { AI_MAX_TOKENS } from './constants'

type CreateServiceModalProps = {
  isOpen: boolean
  onClose: () => void
  editingService?: Service | null
  mode?: ModalMode
  onServiceUpdated?: (service: Service) => void
}

export function CreateServiceModal(props: CreateServiceModalProps) {
  const { isOpen, onClose, editingService, mode, onServiceUpdated } = props

  const router = useRouter()
  const [categories, setCategories] = useState<TypeServiceItem[]>([])

  const [aiOpen, setAiOpen] = useState<boolean>(false)
  const [aiPrompt, setAiPrompt] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState<boolean>(false)
  const [isPublishing, setIsPublishing] = useState<boolean>(false)

  const isEditingMode = mode === ModalMode.EDIT

  const methods = useForm<FieldValues>({
    mode: 'onSubmit',
    defaultValues: DEFAULT_FORM_VALUES
  })

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
    reset
  } = methods

  useEffect(() => {
    if (!isOpen) return

    let cancelled = false

    async function loadCategoriesAndMaybeFillForm() {
      try {
        const list = await typeServicesService.getTypeServices()
        if (cancelled) return
        setCategories(list)
        if (isEditingMode && editingService)
          reset(serviceToFormValues(editingService))
      } catch {
        if (!cancelled) toast.error(VALIDATION_MESSAGES.toast.categoriesError)
      }
    }

    loadCategoriesAndMaybeFillForm()
    return () => {
      cancelled = true
    }
  }, [isOpen, isEditingMode, editingService, reset])

  const onSubmit = async (data: FieldValues) => {
    const isRemote = Boolean(data.isRemote)
    const validAddress = hasValidAddress(data, isRemote)
    if (!isRemote && !validAddress) {
      toast.error(VALIDATION_MESSAGES.toast.addressRequired)
      return
    }

    setIsPublishing(true)
    try {
      const payload = buildServicePayload(data)

      if (isEditingMode && editingService) {
        const updated = await servicesApi.updateService(
          editingService.id,
          payload
        )
        toast.success(VALIDATION_MESSAGES.toast.updateSuccess)
        reset()
        onClose()
        onServiceUpdated?.(updated)
        return
      }

      const service = await servicesApi.createService(payload)
      if (validAddress) {
        await servicesApi.createServiceAddress(
          buildAddressPayload(data, service.id)
        )
      }
      toast.success(VALIDATION_MESSAGES.toast.publishSuccess)
      reset()
      onClose()
      router.push(`/services/${service.id}`)
    } catch (error: unknown) {
      const defaultMsg =
        isEditingMode && editingService
          ? VALIDATION_MESSAGES.toast.updateError
          : VALIDATION_MESSAGES.toast.publishError

      if (error instanceof ApiError && error.details?.length) {
        const fieldMap: Record<string, string> = {
          startDate: FormFields.StartDate,
          endDate: FormFields.EndDate
        }
        for (const detail of error.details) {
          const formField = fieldMap[detail.field] ?? detail.field
          setError(formField, { type: 'server', message: detail.message })
        }
        toast.error(VALIDATION_MESSAGES.toast.fieldErrors)
      } else {
        toast.error(error instanceof Error ? error.message : defaultMsg)
      }
    } finally {
      setIsPublishing(false)
    }
  }

  const handleGenerateAIDescription = async () => {
    const trimmed = aiPrompt.trim()

    if (!trimmed) {
      toast.error(VALIDATION_MESSAGES.toast.aiPromptRequired)
      return
    }
    if (trimmed.length < DESCRIPTION_MIN_LENGTH) {
      toast.error(VALIDATION_MESSAGES.toast.aiPromptTooShort)
      return
    }

    setIsGenerating(true)
    try {
      const textGenerated = await servicesApi.generateAIJobDescription(
        trimmed,
        { maxTokens: AI_MAX_TOKENS }
      )

      setValue(FormFields.Description, textGenerated)
      setAiOpen(false)
      setAiPrompt('')

      playAiGeneratedSound()
      toast.success(VALIDATION_MESSAGES.toast.aiSuccess)
    } catch (error: unknown) {
      toast.error(
        error instanceof Error
          ? error.message
          : VALIDATION_MESSAGES.toast.aiError
      )
    } finally {
      setIsGenerating(false)
    }
  }

  const getModalTitle = () => {
    if (isEditingMode) return LABELS.title.edit
    return LABELS.title.create
  }

  const mainDivClassnames =
    'max-h-[60vh] min-h-[200px] space-y-5 overflow-y-auto overflow-x-hidden px-4 pb-2 custom-scrollbar'

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={getModalTitle()}
      size="lg"
      className="max-w-[650px] p-6"
    >
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className={mainDivClassnames}>
            <ModalServiceTitle />

            <ModalServiceAi
              aiOpen={aiOpen}
              setAiOpen={setAiOpen}
              aiPrompt={aiPrompt}
              setAiPrompt={setAiPrompt}
              isGenerating={isGenerating}
              handleGenerateAIDescription={handleGenerateAIDescription}
            />

            <ModalServiceCategory
              register={register}
              errors={errors}
              categories={categories}
            />

            <ModalServiceDates register={register} errors={errors} />

            <ModalServicePrice />

            <hr className="border-gray-100 my-4" />

            <ModalServiceLocation />
          </div>

          <ModalServiceFooter
            onClose={onClose}
            isPublishing={isPublishing}
            mode={mode as ModalMode}
          />
        </form>
      </FormProvider>
    </Modal>
  )
}

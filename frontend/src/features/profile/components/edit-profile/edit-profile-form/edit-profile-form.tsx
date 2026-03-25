'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FormProvider, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/shared'
import { formatPhone } from '@/shared/lib'
import { Modal } from '@/shared/components/ui/modal/modal'
import { useAuthContext } from '@/features/auth'
import { EDIT_PROFILE_TOAST, PHONE_VALIDATION_MESSAGES } from '../constants'
import { EditAddress } from './address'
import { FormActions } from './form-actions'
import { PersonalInfo } from './personal-info'

type EditProfileFormValues = {
  name: string
  email: string
  birthDate: string
  phone: string
}

type EditProfileFormProps = {
  getPendingAvatarFile?: () => File | null
  clearPendingAvatar?: () => void
}

export function EditProfileForm({
  getPendingAvatarFile,
  clearPendingAvatar
}: EditProfileFormProps) {
  const router = useRouter()
  const { user, updateUser, uploadAvatar } = useAuthContext()
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)

  const methods = useForm<EditProfileFormValues>({
    defaultValues: user
      ? {
          name: user.name,
          email: user.email,
          birthDate: user.birthDate,
          phone: formatPhone(user.phone)
        }
      : undefined
  })

  const onSubmit = async (data: EditProfileFormValues) => {
    const phoneDigits = data.phone.replace(/\D/g, '')
    if (phoneDigits.length !== 10 && phoneDigits.length !== 11) {
      toast.error(PHONE_VALIDATION_MESSAGES.invalidLength)
      return
    }
    try {
      const pendingFile = getPendingAvatarFile?.() ?? null
      if (pendingFile) {
        await uploadAvatar(pendingFile)
        clearPendingAvatar?.()
      }
      await updateUser({ phone: phoneDigits })
      toast.success(EDIT_PROFILE_TOAST.success)
      router.push('/profile')
    } catch {
      toast.error(EDIT_PROFILE_TOAST.error)
    }
  }

  const handleCancelClick = () => setShowCancelConfirm(true)

  const handleConfirmDiscard = () => {
    setShowCancelConfirm(false)
    clearPendingAvatar?.()
    router.push('/profile')
  }

  const isSubmitting = methods.formState.isSubmitting

  if (!user) return null

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="p-6 pt-2 space-y-6"
      >
        <PersonalInfo
          name={user.name}
          email={user.email}
          cpf={user.cpf}
          birthDate={user.birthDate}
        />

        <EditAddress />

        <FormActions onCancel={handleCancelClick} isSubmitting={isSubmitting} />
      </form>

      <Modal
        isOpen={showCancelConfirm}
        onClose={() => setShowCancelConfirm(false)}
        title="Sair da edição de perfil?"
        size="sm"
      >
        <p className="text-muted-foreground text-sm mb-6">
          As alterações não salvas serão perdidas. Deseja realmente sair?
        </p>
        <div className="flex flex-col-reverse sm:flex-row gap-3 justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowCancelConfirm(false)}
          >
            Não, permanecer
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirmDiscard}
          >
            Sim, sair
          </Button>
        </div>
      </Modal>
    </FormProvider>
  )
}

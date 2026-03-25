'use client'

import { useRef, useState, useCallback } from 'react'
import { useAuthContext } from '@/features/auth'
import { getAvatarUrl } from '@/shared/lib'
import { AVATAR_VALIDATION_MESSAGES } from '../constants'
import { HeaderEditAvatar } from '../header-edit-avatar'
import { EditProfileForm } from '../edit-profile-form'
import { toast } from 'sonner'

export function EditProfileContent() {
  const { user } = useAuthContext()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewUrl, setPreviewUrl] = useState<string>('')
  const [pendingAvatarFile, setPendingAvatarFile] = useState<File | null>(null)

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return

      const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
      if (!allowed.includes(file.type)) {
        toast.error(AVATAR_VALIDATION_MESSAGES.invalidType)
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(AVATAR_VALIDATION_MESSAGES.maxSize)
        return
      }

      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl(URL.createObjectURL(file))
      setPendingAvatarFile(file)
    },
    [previewUrl]
  )

  const getPendingAvatarFile = useCallback(
    () => pendingAvatarFile,
    [pendingAvatarFile]
  )

  const clearPendingAvatar = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl('')
    setPendingAvatarFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }, [previewUrl])

  const displayAvatarUrl = previewUrl || getAvatarUrl(user?.avatarUrl) || ''

  if (!user) return null

  return (
    <>
      <HeaderEditAvatar
        avatarUrl={displayAvatarUrl}
        name={user.name}
        fileInputRef={fileInputRef}
        handleFileChange={handleFileChange}
      />
      <EditProfileForm
        getPendingAvatarFile={getPendingAvatarFile}
        clearPendingAvatar={clearPendingAvatar}
      />
    </>
  )
}

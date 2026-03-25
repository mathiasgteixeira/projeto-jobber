'use client'

import { useAuthContext } from '@/features/auth'
import { getAvatarUrl } from '@/shared/lib'
import { HeaderWithAvatar } from '../header-with-avatar'
import { PersonalInformation } from '../personal-information'
import { useRouter } from 'next/navigation'

export function ProfileContent() {
  const router = useRouter()
  const { user, logout } = useAuthContext()

  if (!user) return null
  const avatarUrl = getAvatarUrl(user.avatarUrl) || undefined

  const onResume = () => router.push('/profile/resume')

  return (
    <>
      <HeaderWithAvatar
        name={user.name}
        email={user.email}
        avatarUrl={avatarUrl}
      />
      <PersonalInformation
        email={user.email}
        phone={user.phone}
        birthdate={user.birthDate}
        cpf={user.cpf}
        onResume={onResume}
        onLogout={logout}
      />
    </>
  )
}

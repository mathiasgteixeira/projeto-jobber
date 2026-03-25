'use client'

import { useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { useAuthContext } from '@/features/auth'
import { CreateServiceModal } from '@/features/services/components'
import { Header } from './header'
import { PATHS } from '../constants'

export function HeaderWrapper() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const auth = useAuthContext()
  const { isAuthenticated, logout } = auth

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const searchQuery = searchParams.get('search') ?? ''

  const handleLoginClick = () => router.push(PATHS.AUTH)
  const handleLogoClick = () => router.push(PATHS.SERVICES)

  const handleCreateService = () => {
    if (!isAuthenticated) {
      toast.info('Faça login para criar um serviço')
      return
    }
    setIsCreateModalOpen(true)
  }

  const handleMyServices = () => {
    if (!isAuthenticated) {
      toast.info('Faça login para acessar seus serviços')
      return
    }

    router.push(PATHS.MY_SERVICES)
  }

  const handleAvatarClick = () => {
    if (!isAuthenticated) {
      toast.info('Faça login para acessar seu perfil')
      router.push(PATHS.AUTH)
      return
    }

    router.push(PATHS.PROFILE)
  }

  const handleLogout = () => {
    logout()
    router.push(PATHS.AUTH)
  }

  const handleSearch = (query: string) => {
    const normalizedQuery = query.trim()
    const targetUrl = normalizedQuery
      ? `${PATHS.SERVICES}?search=${encodeURIComponent(normalizedQuery)}`
      : PATHS.SERVICES

    const currentSearch = searchParams.get('search') ?? ''
    const currentIsServicesList = pathname === PATHS.SERVICES
    if (currentIsServicesList && currentSearch === normalizedQuery) return

    router.push(targetUrl)
  }

  const isInAuthView = pathname.includes('/auth')

  return !isInAuthView ? (
    <>
      <Header
        auth={{ user: auth.user, isAuthenticated: auth.isAuthenticated }}
        onLoginClick={handleLoginClick}
        onLogoClick={handleLogoClick}
        onSearch={handleSearch}
        searchQuery={searchQuery}
        onCreateService={handleCreateService}
        onMyServices={handleMyServices}
        onAvatarClick={handleAvatarClick}
        onLogout={handleLogout}
      />

      <CreateServiceModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </>
  ) : null
}

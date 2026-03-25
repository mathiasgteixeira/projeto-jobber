'use client'

import { useAuthContext } from '@/features/auth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { SERVICES_PATH } from '../constants'

type RequireGuestProps = {
  children: React.ReactNode
}

/**
 * Protege rotas exclusivas para visitantes (não logados).
 * Redireciona para /services se já estiver autenticado.
 * Exceção: não redireciona quando showRegisterSuccess está true (tela "Conta criada com sucesso!").
 * Só decide após o auth estar inicializado para evitar redirect em loop.
 */
export function RequireGuest({ children }: RequireGuestProps) {
  const { isAuthenticated, isAuthInitialized, showRegisterSuccess } =
    useAuthContext()
  const router = useRouter()

  const shouldRedirect =
    isAuthInitialized && isAuthenticated && !showRegisterSuccess

  useEffect(() => {
    if (!shouldRedirect) return
    router.replace(SERVICES_PATH)
  }, [shouldRedirect, router])

  if (!isAuthInitialized) return null
  if (isAuthenticated && !showRegisterSuccess) return null
  return <>{children}</>
}

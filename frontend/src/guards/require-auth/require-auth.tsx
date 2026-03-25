'use client'

import { useAuthContext } from '@/features/auth'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { AUTH_PATH } from '../constants'

type RequireAuthProps = {
  children: React.ReactNode
  /** Mensagem exibida ao redirecionar usuário não logado */
  message?: string
}

/**
 * Protege rotas que exigem usuário autenticado.
 * Redireciona para /auth se não estiver logado.
 * Só decide após o auth estar inicializado (ex.: verificação da sessão via getMe) para evitar flash /services → /auth → /services.
 */
export function RequireAuth({ children, message }: RequireAuthProps) {
  const { isAuthenticated, isAuthInitialized } = useAuthContext()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isAuthInitialized || isAuthenticated) return
    if (message) toast.info(message)
    router.replace(`${AUTH_PATH}?redirect=${encodeURIComponent(pathname)}`)
  }, [isAuthenticated, isAuthInitialized, router, pathname, message])

  if (!isAuthInitialized || !isAuthenticated) return null
  return <>{children}</>
}

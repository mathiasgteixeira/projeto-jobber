'use client'

import { useAuthContext } from '@/features/auth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { SERVICES_PATH } from '../constants'

type RedirectIfAuthProps = {
  children: React.ReactNode
}

/**
 * Na rota raiz (/): se o usuário estiver logado, redireciona para /services.
 * Caso contrário, exibe o conteúdo (landing).
 * Só exibe a landing após o auth estar inicializado para evitar flash.
 */
export function RedirectIfAuth({ children }: RedirectIfAuthProps) {
  const { isAuthenticated, isAuthInitialized } = useAuthContext()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthInitialized || !isAuthenticated) return
    router.replace(SERVICES_PATH)
  }, [isAuthenticated, isAuthInitialized, router])

  if (!isAuthInitialized || isAuthenticated) return null
  return <>{children}</>
}

'use client'

import { PATHS } from '@/shared/components/layout/constants'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { ActionLabel } from '../types'

type ProtectedActionParams = {
  actionLabel: ActionLabel
}

export function useProtectedAction() {
  const router = useRouter()

  return ({ actionLabel }: ProtectedActionParams) => {
    toast.info(`Faça login para ${actionLabel}.`)
    router.push(PATHS.AUTH)
  }
}

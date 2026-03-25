import { useEffect, useState } from 'react'
import { usersService } from '@/features/auth'
import type { UserType } from '@/features/auth/types'
import {
  type Service,
  StatusType,
  CandidatureStatus
} from '@/features/services'

export function useHiredJobber(
  service: Service | null,
  currentUserId?: string
) {
  const [jobber, setJobber] = useState<UserType | null>(null)

  const shouldShowHiredJobber =
    service?.status === StatusType.COMPLETED &&
    !!service?.selectedUserId &&
    !(service.candidatures ?? []).some(
      (c) =>
        c.userId === currentUserId && c.status === CandidatureStatus.REJECTED
    )

  useEffect(() => {
    if (!shouldShowHiredJobber || !service?.selectedUserId) return

    let cancelled = false

    usersService
      .getUserById(service.selectedUserId)
      .then((user) => {
        if (!cancelled) setJobber(user)
      })
      .catch(() => {
        if (!cancelled) setJobber(null)
      })

    return () => {
      cancelled = true
    }
  }, [shouldShowHiredJobber, service?.selectedUserId])

  return shouldShowHiredJobber ? jobber : null
}

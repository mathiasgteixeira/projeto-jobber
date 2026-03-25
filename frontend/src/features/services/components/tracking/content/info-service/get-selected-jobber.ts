import type { Service } from '@/features/services/types'

export function getSelectedJobber(service: Service) {
  if (!service.selectedUserId) return null
  const candidature = service.candidatures?.find(
    (c) => c.userId === service.selectedUserId
  )
  return candidature?.user ?? service.selectedUser ?? null
}

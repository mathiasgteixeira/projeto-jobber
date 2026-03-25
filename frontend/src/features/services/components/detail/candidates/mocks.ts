import type { ServiceCandidature } from '@/features/services/types'
import { CandidatureStatus } from '@/features/services/enums'

export const mockCandidatures: ServiceCandidature[] = [
  {
    id: 'cand-1',
    status: CandidatureStatus.PENDING,
    proposedPrice: 1400,
    proposedCompletionDate: '2025-02-08T23:59:59.000Z',
    userId: 'user-1',
    serviceId: '1',
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    user: { id: 'user-1', name: 'Ana Costa', avatarUrl: null }
  }
]

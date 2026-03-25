import type { ServiceCreator } from '@/features/services/types'

export const mockContractorWithAvatar: ServiceCreator = {
  id: 'creator-1',
  name: 'Mariana Costa',
  avatarUrl: 'https://example.com/avatar.jpg'
}

export const mockContractorWithoutAvatar: ServiceCreator = {
  id: 'creator-2',
  name: 'Carlos Silva',
  avatarUrl: null
}

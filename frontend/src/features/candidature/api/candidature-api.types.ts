export type CreateCandidatureRequest = {
  serviceId: string
  proposedPrice: number
  proposedCompletionDate?: string
}

export enum CandidatureStatus {
  PENDING = 'PENDING',
  SELECTED = 'SELECTED',
  REJECTED = 'REJECTED'
}

export type CandidatureApi = {
  id: string
  status: CandidatureStatus
  proposedPrice: number
  proposedCompletionDate: string | null
  message: string | null
  userId: string
  serviceId: string
  createdAt: string
  updatedAt: string
}

export type ApiCandidatureResponse = {
  success: boolean
  data: CandidatureApi
  message: string
}

export type ApiCandidatureListResponse = {
  success: boolean
  data: CandidatureApi[]
  message: string
}

export type UpdateCandidatureStatusRequest = {
  status: Exclude<CandidatureStatus, 'PENDING'>
}

export type UpdateCandidatureProposalRequest = {
  proposedPrice: number
  proposedCompletionDate?: string | null
}

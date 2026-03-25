export enum CandidatureStatus {
  PENDING = 'PENDING',
  SELECTED = 'SELECTED',
  REJECTED = 'REJECTED'
}

export enum StatusType {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  WAITING_APPROVAL = 'WAITING_APPROVAL',
  COMPLETED = 'COMPLETED',
  WAITING_PAYMENT = 'WAITING_PAYMENT'
}

export const SERVICE_STATUS_FILTER_ALL = 'all'

export enum ServiceRole {
  CREATOR = 'creator',
  JOBBER = 'jobber',
  REJECTED = 'rejected'
}

export enum InputType {
  TEXT = 'text',
  NUMBER = 'number',
  DATE = 'date'
}

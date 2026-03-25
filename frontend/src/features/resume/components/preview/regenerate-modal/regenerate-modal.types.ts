import { ElementType } from 'react'

export enum StepStatus {
  COMPLETED = 'completed',
  ACTIVE = 'active',
  PENDING = 'pending'
}

export enum ModalPhase {
  IDLE = 'idle',
  LOADING = 'loading',
  TYPING = 'typing',
  DONE = 'done'
}

export type Step = {
  id: string
  label: string
  icon: ElementType
}

import {
  EXPERIENCE_ERROR_MESSAGES,
  EXPERIENCE_VALIDATION_MESSAGES
} from '@/features/profile/api/constants'

export const LOAD_ERROR = EXPERIENCE_ERROR_MESSAGES.LIST
export const REFETCH_ERROR = EXPERIENCE_ERROR_MESSAGES.REFETCH
export const DELETE_ERROR = EXPERIENCE_ERROR_MESSAGES.DELETE
export const SAVE_ERROR_FALLBACK = EXPERIENCE_ERROR_MESSAGES.SAVE_FALLBACK

export const VALIDATION = EXPERIENCE_VALIDATION_MESSAGES

export const FORM_LABELS = {
  EDIT: 'Editar experiência',
  NEW: 'Nova experiência',
  SUBMIT_UPDATE: 'Atualizar',
  SUBMIT_ADD: 'Adicionar experiência',
  CANCEL: 'Cancelar',
  ADD_TRIGGER: 'Adicionar experiência'
} as const

export const EXPERIENCE_SUCCESS_MESSAGES = {
  UPDATE: 'Experiência atualizada com sucesso!',
  CREATE: 'Experiência criada com sucesso!',
  DELETE: 'Experiência excluída com sucesso.'
} as const

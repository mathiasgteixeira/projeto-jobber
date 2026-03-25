export const ADDRESS_ERROR_MESSAGES = {
  CREATE: 'Não foi possível cadastrar o endereço.',
  UPDATE: 'Não foi possível atualizar o endereço.'
} as const

export const EXPERIENCE_ERROR_MESSAGES = {
  LIST: 'Não foi possível carregar as experiências.',
  REFETCH: 'Não foi possível atualizar a lista.',
  CREATE: 'Não foi possível cadastrar a experiência.',
  UPDATE: 'Não foi possível atualizar a experiência.',
  DELETE: 'Não foi possível excluir a experiência.',
  SAVE_FALLBACK: 'Não foi possível salvar.'
} as const

export const EXPERIENCE_VALIDATION_MESSAGES = {
  COMPANY_REQUIRED: 'Informe o nome da empresa.',
  TITLE_REQUIRED: 'Informe o cargo/função.',
  START_DATE_REQUIRED: 'Informe a data de início.',
  END_DATE_OR_CURRENT:
    'Informe a data de término ou marque como experiência atual.'
} as const

export type AddressErrorMessageKey = keyof typeof ADDRESS_ERROR_MESSAGES

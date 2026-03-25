export const DEFAULT_COUNTRY = 'Brasil'

type AddressField = {
  label: string
  id: string
  placeholder?: string
}

export const ADDRESS_FIELDS = {
  cep: { label: 'CEP', id: 'cep', placeholder: '00000-000' },
  publicPlace: {
    label: 'Rua / Av',
    id: 'publicPlace',
    placeholder: 'Nome da rua'
  },
  number: { label: 'Número', id: 'number', placeholder: '123' },
  complement: {
    label: 'Compl.',
    id: 'complement',
    placeholder: 'Apto, Bloco, etc.'
  },
  district: { label: 'Bairro', id: 'district', placeholder: 'Bairro' },
  city: { label: 'Cidade', id: 'city', placeholder: 'Cidade' },
  state: { label: 'Estado', id: 'state', placeholder: 'Selecione o estado' },
  country: { label: 'País', id: 'country' }
} as const satisfies Record<string, AddressField>

export const MESSAGES = {
  TITLE_EDIT: 'Editar Endereço',
  TITLE_CREATE: 'Cadastrar Endereço',
  SUCCESS_UPDATE: 'Endereço atualizado com sucesso.',
  SUCCESS_CREATE: 'Endereço cadastrado com sucesso.',
  ERROR_SAVE: 'Erro ao salvar endereço.',
  FILL_REQUIRED: 'Preencha todos os campos obrigatórios.'
} as const satisfies Record<string, string>

export const VALIDATION_MESSAGES = {
  cep: {
    required: 'CEP é obrigatório.',
    length: 'CEP deve ter 8 caracteres.'
  },
  publicPlace: {
    required: 'Rua / Av é obrigatória.',
    minLength: 'Logradouro deve ter ao menos 3 caracteres.'
  },
  number: {
    required: 'Número é obrigatório.',
    invalid: 'Informe um número válido.'
  },
  district: {
    required: 'Bairro é obrigatório.',
    minLength: 'Bairro deve ter ao menos 2 caracteres.'
  },
  city: {
    required: 'Cidade é obrigatória.',
    minLength: 'Cidade deve ter ao menos 2 caracteres.'
  },
  state: {
    required: 'Estado é obrigatório.'
  }
} as const

export const BUTTONS = {
  CANCEL: 'Cancelar',
  SAVE: 'Salvar endereço',
  SAVING: 'Salvando...'
} as const satisfies Record<string, string>

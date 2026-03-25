import type { RegisterStep1Values } from './types'

export const DEFAULT_STEP_1_VALUES: RegisterStep1Values = {
  name: '',
  cpf: '',
  phone: '',
  birthDate: ''
}

export const DEFAULT_STEP_2_VALUES = {
  email: '',
  password: '',
  confirmPassword: ''
} as const

export const REGISTER_VALIDATION_MESSAGES = {
  passwordMismatch: 'As senhas não coincidem.'
} as const

export const REGISTER_TOAST = {
  success: {
    title: 'Conta criada com sucesso!',
    description: 'Bem-vindo ao Jobber. Você já pode acessar os serviços.',
    duration: 4000
  },
  error: {
    title: 'Erro ao criar conta',
    genericDescription: 'Ocorreu um erro ao processar seu cadastro.'
  }
} as const

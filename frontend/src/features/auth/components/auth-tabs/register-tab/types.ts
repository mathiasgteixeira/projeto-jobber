export type RegisterFormValues = {
  // step 1: personal info
  name: string
  cpf: string
  phone: string
  birthDate: string
  // step 2 - acess data
  email: string
  password: string
  confirmPassword: string
}

export type RegisterStep1Values = Pick<
  RegisterFormValues,
  'name' | 'cpf' | 'phone' | 'birthDate'
>

export type FormRegisterStep2Values = Pick<
  RegisterFormValues,
  'email' | 'password' | 'confirmPassword'
>

export const REGISTER_STEP_1_FIELDS = [
  'name',
  'cpf',
  'phone',
  'birthDate'
] as const satisfies readonly (keyof RegisterFormValues)[]

/** Erro de cadastro vindo da API: mensagem geral + erros por campo (para exibir no step correto). */
export type RegisterValidationError = {
  step: 1 | 2
  message: string
  fieldErrors: Record<string, string>
}

/** Dados do step 2 preservados ao voltar para o step 1 (para não perder ao retornar). */
export type RegisterStep2Preserved = Pick<
  RegisterFormValues,
  'email' | 'password' | 'confirmPassword'
> & { acceptedTerms: boolean }

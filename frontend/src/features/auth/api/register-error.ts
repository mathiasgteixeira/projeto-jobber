import { getHttpErrorMessage, HttpStatus } from '@/shared/lib/api'
import type { ApiErrorBody } from '@/shared/lib/api'

export type RegisterApiErrorPayload = {
  message: string
  fieldErrors: Record<string, string>
}

const STEP_1_FIELDS = ['name', 'cpf', 'phone', 'birthDate'] as const

function isStep1Field(field: string): boolean {
  return STEP_1_FIELDS.includes(field as (typeof STEP_1_FIELDS)[number])
}

export function getRegisterErrorStep(
  fieldErrors: Record<string, string>
): 1 | 2 {
  const hasStep1 = Object.keys(fieldErrors).some(isStep1Field)
  return hasStep1 ? 1 : 2
}

const DEFAULT_TOAST_MESSAGE =
  'Não foi possível concluir o cadastro. Tente novamente.'
const DEFAULT_FIELD_MESSAGE = 'Campo inválido.'

const FIELD_MESSAGES_409: Record<string, string> = {
  email: 'Já existe um usuário com este e-mail.',
  cpf: 'Já existe um usuário com este CPF.'
}

const FIELD_MESSAGES_VALIDATION: Record<string, string> = {
  name: 'Nome inválido.',
  cpf: 'CPF inválido.',
  phone: 'Telefone inválido.',
  birthDate: 'Data de nascimento inválida.',
  email: 'E-mail inválido.',
  password: 'Senha inválida.',
  confirmPassword: 'Confirmação de senha não corresponde.'
}

function getFieldFallback(field: string, status: number): string {
  const messages =
    status === HttpStatus.CONFLICT
      ? FIELD_MESSAGES_409
      : FIELD_MESSAGES_VALIDATION
  return messages[field] ?? DEFAULT_FIELD_MESSAGE
}

function buildFieldErrors(
  status: number,
  body?: ApiErrorBody
): Record<string, string> {
  const fieldErrors: Record<string, string> = {}
  const details = body?.data
  if (!Array.isArray(details) || details.length === 0) return fieldErrors

  for (const { field, message: backendMsg } of details) {
    if (!field) continue
    const message =
      (typeof backendMsg === 'string' ? backendMsg : undefined) ??
      getFieldFallback(field, status)
    fieldErrors[field] = message
  }
  return fieldErrors
}

function getToastMessage(
  status: number,
  body: ApiErrorBody | undefined,
  fieldErrors: Record<string, string>
): string {
  const backendMessage =
    typeof body?.message === 'string' ? body.message : undefined
  if (backendMessage) return backendMessage

  const firstFieldMsg = Object.values(fieldErrors)[0]
  if (status === HttpStatus.CONFLICT && firstFieldMsg) return firstFieldMsg

  return getHttpErrorMessage(status, DEFAULT_TOAST_MESSAGE)
}

export function parseRegisterApiError(
  status: number,
  body?: ApiErrorBody
): RegisterApiErrorPayload {
  const fieldErrors = buildFieldErrors(status, body)
  const message = getToastMessage(status, body, fieldErrors)
  return { message, fieldErrors }
}

export class RegisterApiError extends Error {
  constructor(
    message: string,
    public readonly fieldErrors: Record<string, string> = {}
  ) {
    super(message)
    this.name = 'RegisterApiError'
  }
}

export type RegisterValidationPayload = {
  step: 1 | 2
  message: string
  fieldErrors: Record<string, string>
}

export function toRegisterValidationPayload(
  error: unknown
): RegisterValidationPayload | null {
  if (!(error instanceof RegisterApiError)) return null
  return {
    step: getRegisterErrorStep(error.fieldErrors),
    message: error.message,
    fieldErrors: error.fieldErrors
  }
}

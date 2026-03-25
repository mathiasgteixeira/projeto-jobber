import { StatusCodes } from 'http-status-codes'

export { StatusCodes as HttpStatus }

const HTTP_STATUS_MESSAGES: Record<number, string> = {
  [StatusCodes.BAD_REQUEST]:
    'Requisição inválida. Verifique os dados e tente novamente.',
  [StatusCodes.UNAUTHORIZED]: 'Não autorizado. Faça login novamente.',
  [StatusCodes.FORBIDDEN]: 'Acesso negado.',
  [StatusCodes.NOT_FOUND]: 'Recurso não encontrado.',
  [StatusCodes.CONFLICT]: 'Conflito com dados existentes.',
  [StatusCodes.UNPROCESSABLE_ENTITY]: 'Dados inválidos.',
  [StatusCodes.INTERNAL_SERVER_ERROR]:
    'Erro no servidor. Tente novamente mais tarde.'
}

const DEFAULT_MESSAGE = 'Ocorreu um erro inesperado. Tente novamente.'

export function getHttpErrorMessage(status: number, fallback?: string): string {
  return HTTP_STATUS_MESSAGES[status] ?? fallback ?? DEFAULT_MESSAGE
}

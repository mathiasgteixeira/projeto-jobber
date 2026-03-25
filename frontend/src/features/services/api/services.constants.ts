export const API_ERROR_MESSAGES = {
  GET_TYPE_SERVICES:
    'Não foi possível buscar os tipos de serviço. Tente novamente.',
  GET_SERVICES: 'Não foi possível carregar os serviços. Tente novamente.',
  GET_SERVICE: 'Não foi possível carregar o serviço. Tente novamente.',
  GET_MY_METRICS:
    'Não foi possível carregar as métricas dos seus serviços. Tente novamente.',
  GET_MY_SERVICES: 'Não foi possível carregar seus serviços. Tente novamente.',
  CREATE_SERVICE: 'Erro ao publicar serviço.',
  UPDATE_SERVICE: 'Erro ao atualizar serviço.',
  UPDATE_SERVICE_NO_RESPONSE:
    'A API não retornou o serviço atualizado. Tente novamente.',
  CREATE_SERVICE_ADDRESS: 'Erro ao cadastrar endereço do serviço.',
  CREATE_SERVICE_NO_RESPONSE:
    'A API não retornou o serviço criado. Tente novamente.',
  GENERATE_AI_DESCRIPTION: 'Erro ao gerar descrição com a IA.',
  GENERATE_AI_INVALID_RESPONSE: 'Resposta inválida da IA.',
  CONFIRM_FINISH_SERVICE: 'Erro ao confirmar conclusão do serviço.'
} as const

export type ApiErrorMessageKey = keyof typeof API_ERROR_MESSAGES

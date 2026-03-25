export const API_ERROR_MESSAGES = {
  LOGIN:
    'Não foi possível realizar o login. Verifique seu e-mail e senha e tente novamente.',
  LOGOUT: 'Erro ao encerrar sessão.',
  REGISTER:
    'Não foi possível concluir o cadastro. Verifique os dados e tente novamente.',
  UPDATE_PROFILE: 'Não foi possível atualizar o perfil. Tente novamente.',
  UPLOAD_AVATAR: 'Não foi possível enviar a foto.',
  GET_USER_BY_ID: 'Não foi possível buscar o usuário.'
} as const

export type ApiErrorMessageKey = keyof typeof API_ERROR_MESSAGES

//export const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4444'
//para rodar localmente descomentar a linha acima e comentar a de baixo
export const BASE_URL = 'https://v2-jobber-backend.onrender.com'

export const HEADERS = {
  'Content-Type': 'application/json'
}

/** Inclui cookies de sessão em todas as requisições ao backend */
export const CREDENTIALS: RequestCredentials = 'include'

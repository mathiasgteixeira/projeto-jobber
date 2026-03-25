import { BASE_URL } from './api'

/**
 * Retorna a URL completa do avatar.
 * Se já for URL absoluta (ex.: ImgBB), usa como está.
 * Caso contrário, considera como path e concatena com BASE_URL.
 */
export function getAvatarUrl(avatarUrl: string | null | undefined): string {
  if (!avatarUrl) return ''
  if (avatarUrl.startsWith('http://') || avatarUrl.startsWith('https://')) {
    return avatarUrl
  }
  const base = BASE_URL.replace(/\/$/, '')
  const path = avatarUrl.startsWith('/') ? avatarUrl : `/${avatarUrl}`
  return `${base}${path}`
}

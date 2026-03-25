/**
 * Mensagens de estado vazio do currículo, por seção e por audiência
 * (visitante = PUBLIC, dono do perfil = PRIVATE).
 */
export const RESUME_EMPTY_MESSAGES = {
  reviews: {
    PRIVATE: 'Você ainda não possui avaliações recebidas.',
    PUBLIC: 'Este profissional ainda não possui avaliações recebidas.'
  },
  professionalExperience: {
    PRIVATE: 'Você ainda não possui experiências profissionais cadastradas.',
    PUBLIC: 'Nenhuma experiência profissional encontrada.'
  }
} as const

export type ResumeEmptySection = keyof typeof RESUME_EMPTY_MESSAGES

export function getEmptyStateMessage(
  section: ResumeEmptySection,
  isPublic: boolean
): string {
  const messages = RESUME_EMPTY_MESSAGES[section]
  return isPublic ? messages.PUBLIC : messages.PRIVATE
}

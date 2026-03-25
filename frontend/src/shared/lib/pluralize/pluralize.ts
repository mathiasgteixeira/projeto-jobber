export type PluralizeParams = {
  count: number
  singular: string
  plural: string
}

/**
 * Retorna a forma singular ou plural conforme a quantidade.
 * Útil para labels como "1 avaliação" / "2 avaliações", "1 Serviço" / "N Serviços".
 */
export function pluralize({
  count,
  singular,
  plural
}: PluralizeParams): string {
  return count === 1 ? singular : plural
}

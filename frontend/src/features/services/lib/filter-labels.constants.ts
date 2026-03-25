/** Enum de opções de prazo (dias) para o filtro de deadline */
export enum DeadlineFilter {
  ONE_DAY = 1,
  THREE_DAYS = 3,
  SEVEN_DAYS = 7,
  FIFTEEN_DAYS = 15,
  THIRTY_DAYS = 30
}

/** Labels exibidos no filtro de prazo */
export const DeadlineFilterLabel: Record<DeadlineFilter, string> = {
  [DeadlineFilter.ONE_DAY]: 'Em 1 dia',
  [DeadlineFilter.THREE_DAYS]: 'Em 3 dias',
  [DeadlineFilter.SEVEN_DAYS]: 'Em 7 dias',
  [DeadlineFilter.FIFTEEN_DAYS]: 'Em 15 dias',
  [DeadlineFilter.THIRTY_DAYS]: 'Em 30 dias'
}

/** Faixa de preço padrão do filtro (valores min/max) */
export enum PriceRange {
  MIN = 1,
  MAX = 5000
}

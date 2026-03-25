/** Valor sentinela para "todos" nos filtros */
export const LABEL_ALL_SERVICES = 'all'

/** Enum para identificar qual botão disparou o loading */
export enum FilterLoadingSource {
  APPLY = 'apply',
  CLEAR = 'clear'
}

export type FilterLoadingSourceValue = FilterLoadingSource | null

/** Tipo dos filtros aplicados na UI */
export type Filters = {
  category: string
  state: string
  isRemote: boolean
  deadline: string
  priceRange: number[]
}

/** Valores padrão dos filtros (estado inicial) */
export const DEFAULT_FILTERS: Filters = {
  category: LABEL_ALL_SERVICES,
  state: LABEL_ALL_SERVICES,
  isRemote: false,
  deadline: LABEL_ALL_SERVICES,
  priceRange: [1, 5000] // PriceRange.MIN e MAX
}

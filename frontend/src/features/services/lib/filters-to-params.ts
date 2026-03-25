import { Filters } from '../components/filters'
import type { ListServicesParams } from '../api'
import { LABEL_ALL_SERVICES } from './filters.defaults'
import { PriceRange } from './filter-labels.constants'

const isAll = (value?: string) => !value || value === LABEL_ALL_SERVICES

function normalizePriceRange(priceRange?: number[]): [number, number] {
  const [a, b] = priceRange ?? []
  if (a == null || b == null) return [PriceRange.MIN, PriceRange.MAX]
  return a <= b ? [a, b] : [b, a]
}

function isDefaultPriceRange([min, max]: [number, number]) {
  return min === PriceRange.MIN && max === PriceRange.MAX
}

function buildEndDateLte(deadline: Filters['deadline']) {
  if (isAll(deadline)) return undefined

  const days = Number(deadline)
  if (Number.isNaN(days)) return undefined

  const endDate = new Date()
  endDate.setDate(endDate.getDate() + days)
  return endDate.toISOString()
}

function hasAnyFilter(params: ListServicesParams) {
  return Boolean(
    params.typeServiceId ||
    params.state ||
    params.isRemote ||
    params.endDate?.lte ||
    params.price?.gte ||
    params.price?.lte
  )
}

export function filtersToApiParams(
  filters: Filters
): ListServicesParams | undefined {
  const params: ListServicesParams = {}

  if (!isAll(filters.category)) params.typeServiceId = filters.category
  if (!isAll(filters.state)) params.state = filters.state
  if (filters.isRemote) params.isRemote = true

  const range = normalizePriceRange(filters.priceRange)
  if (!isDefaultPriceRange(range)) {
    const [min, max] = range
    params.price = {
      ...(min > 0 ? { gte: min } : {}),
      ...(max < PriceRange.MAX || min > 0 ? { lte: max } : {})
    }
  }

  const endDateLte = buildEndDateLte(filters.deadline)
  if (endDateLte) {
    params.endDate = { lte: endDateLte }
  }

  return hasAnyFilter(params) ? params : undefined
}

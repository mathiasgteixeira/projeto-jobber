'use client'

import { Button, Label, Slider } from '@/shared/components/ui'
import { BR_STATES } from '@/shared/lib'
import { Loader2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import {
  DeadlineFilterLabel,
  DeadlineFilter,
  PriceRange,
  DEFAULT_FILTERS,
  FilterLoadingSource,
  type FilterLoadingSourceValue
} from '../../lib'
import { FilterSelect } from './filter-select'
import type { TypeServiceOption } from '../../api'
import type { Filters } from './filter-sidebar.types'
import { RemoteFilter } from './remote-filter'
type FilterSidebarProps = {
  appliedFilters?: Filters
  onApplyFilters?: (filters: Filters) => void
  onClearFilters?: () => void
  typeServiceOptions?: TypeServiceOption[]
  loading?: boolean
  loadingSource?: FilterLoadingSourceValue
}

export function FilterSidebar(props: FilterSidebarProps) {
  const {
    appliedFilters,
    onApplyFilters,
    onClearFilters,
    typeServiceOptions = [],
    loading,
    loadingSource = null
  } = props

  const [category, setCategory] = useState<string>(
    appliedFilters?.category ?? DEFAULT_FILTERS.category
  )
  const [stateFilter, setStateFilter] = useState<string>(
    appliedFilters?.state ?? DEFAULT_FILTERS.state
  )
  const [isRemote, setIsRemote] = useState<boolean>(
    appliedFilters?.isRemote ?? DEFAULT_FILTERS.isRemote
  )
  const [deadline, setDeadline] = useState<string>(
    appliedFilters?.deadline ?? DEFAULT_FILTERS.deadline
  )
  const [priceRange, setPriceRange] = useState<number[]>(() => {
    const pr = appliedFilters?.priceRange ?? DEFAULT_FILTERS.priceRange
    if (pr.length >= 2) {
      const [a, b] = pr
      const min = Math.max(PriceRange.MIN, Math.min(a, b))
      const max = Math.max(a, b)
      return [min, max]
    }
    return DEFAULT_FILTERS.priceRange
  })

  const appliedCategory = appliedFilters?.category
  const appliedState = appliedFilters?.state
  const appliedIsRemote = appliedFilters?.isRemote
  const appliedDeadline = appliedFilters?.deadline
  const appliedPrice0 = appliedFilters?.priceRange?.[0]
  const appliedPrice1 = appliedFilters?.priceRange?.[1]
  useEffect(() => {
    if (!appliedFilters) return
    const id = setTimeout(() => {
      setCategory(appliedFilters.category ?? DEFAULT_FILTERS.category)
      setStateFilter(appliedFilters.state ?? DEFAULT_FILTERS.state)
      setIsRemote(appliedFilters.isRemote ?? DEFAULT_FILTERS.isRemote)
      setDeadline(appliedFilters.deadline ?? DEFAULT_FILTERS.deadline)
      if (appliedFilters.priceRange?.length >= 2) {
        const [a, b] = appliedFilters.priceRange
        const min = Math.max(PriceRange.MIN, Math.min(a, b))
        const max = Math.max(a, b)
        setPriceRange([min, max])
      } else {
        setPriceRange(DEFAULT_FILTERS.priceRange)
      }
    }, 0)
    return () => clearTimeout(id)
  }, [
    appliedCategory,
    appliedState,
    appliedIsRemote,
    appliedDeadline,
    appliedPrice0,
    appliedPrice1,
    appliedFilters
  ])

  const showApplyLoading =
    loading && loadingSource === FilterLoadingSource.APPLY
  const showClearLoading =
    loading && loadingSource === FilterLoadingSource.CLEAR

  const handleApply = () => {
    const [minPrice, maxPrice] =
      priceRange[0] <= priceRange[1]
        ? [Math.max(PriceRange.MIN, priceRange[0]), priceRange[1]]
        : [Math.max(PriceRange.MIN, priceRange[1]), priceRange[0]]
    onApplyFilters?.({
      category,
      state: stateFilter,
      isRemote,
      deadline,
      priceRange: [minPrice, maxPrice]
    })
  }

  const handleClear = () => {
    setCategory(DEFAULT_FILTERS.category)
    setStateFilter(DEFAULT_FILTERS.state)
    setIsRemote(DEFAULT_FILTERS.isRemote)
    setDeadline(DEFAULT_FILTERS.deadline)
    setPriceRange(DEFAULT_FILTERS.priceRange)
    onClearFilters?.()
  }

  const deadlineOptions = Object.values(DeadlineFilter)
    .filter((v): v is DeadlineFilter => typeof v === 'number')
    .map((days) => ({
      value: String(days),
      label: DeadlineFilterLabel[days]
    }))
  const stateOptions = BR_STATES.map((state) => ({
    value: state.value,
    label: state.label
  }))

  return (
    <div className="bg-white rounded-lg border p-6 space-y-6 sticky top-24 h-fit">
      <div>
        <h3 className="font-semibold text-lg mb-4">Filtros</h3>
      </div>

      <FilterSelect
        label="Tipo de serviço"
        value={category}
        onValueChange={setCategory}
        options={typeServiceOptions}
      />

      <FilterSelect
        label="Estado"
        value={stateFilter}
        onValueChange={setStateFilter}
        options={stateOptions}
      />

      <FilterSelect
        label="Prazo de entrega"
        value={deadline}
        onValueChange={setDeadline}
        options={deadlineOptions}
      />

      <RemoteFilter isRemote={isRemote} setIsRemote={setIsRemote} />

      <div className="space-y-3">
        <Label>Faixa de valor</Label>
        <div className="pt-2">
          <Slider
            min={1}
            max={10000}
            step={100}
            value={priceRange}
            onValueChange={setPriceRange}
            className="mb-3"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>R$ {priceRange[0]}</span>
            <span>R$ {priceRange[1]}</span>
          </div>
        </div>
      </div>

      <Button
        className="w-full bg-primary hover:bg-primary/90"
        onClick={handleApply}
        disabled={showApplyLoading}
      >
        {showApplyLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          'Aplicar filtros'
        )}
      </Button>

      <Button
        variant="outlineMuted"
        className="w-full"
        onClick={handleClear}
        disabled={showClearLoading}
      >
        {showClearLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          'Limpar filtros'
        )}
      </Button>
    </div>
  )
}

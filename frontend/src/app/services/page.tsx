'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { SlidersHorizontal } from 'lucide-react'

import { Button } from '@/shared/components/ui'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/shared/components/ui'

import {
  servicesApi,
  API_ERROR_MESSAGES,
  typeServicesService,
  type TypeServiceOption,
  ServiceCard,
  FilterSidebar,
  type Filters,
  DEFAULT_FILTERS,
  FilterLoadingSource,
  StatusType,
  type Service,
  type OnViewDetailsParams,
  filtersToApiParams,
  HeaderServicesPage,
  EmptyFilter,
  EmptySearch
} from '@/features/services'

import { pluralize } from '@/shared/lib'
import { ServicesErrorState } from './services-error-state'

export default function Services() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const searchTerm = searchParams.get('search')?.trim()

  const [services, setServices] = useState<Service[]>([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const observer = useRef<IntersectionObserver | null>(null)
  const isFetching = useRef(false)
  const nextPageRef = useRef(1)
  nextPageRef.current = page

  const [typeServiceOptions, setTypeServiceOptions] = useState<
    TypeServiceOption[]
  >([])
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)

  const [loading, setLoading] = useState(true)
  const [loadingSource, setLoadingSource] =
    useState<FilterLoadingSource | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false)
  const [refetchKey, setRefetchKey] = useState(0)

  const hasActiveFilters = !!filtersToApiParams(filters)

  const params = useMemo(
    () => ({
      ...(searchTerm ? { search: searchTerm } : {}),
      ...(filtersToApiParams(filters) ?? {}),
      status: StatusType.OPEN
    }),
    [filters, searchTerm]
  )

  const fetchTypeServices = useCallback(async () => {
    try {
      const typeList = await typeServicesService.getTypeServices()

      setTypeServiceOptions(
        typeList.map((ts) => ({
          value: ts.id,
          label: ts.label
        }))
      )
    } catch (error) {
      console.error(error)
    }
  }, [])

  const fetchServices = useCallback(
    async (targetPage: number, replace: boolean = false) => {
      if (isFetching.current) return

      isFetching.current = true
      if (replace) setLoading(true)

      setError(null)

      try {
        const list = await servicesApi.getServices({
          ...params,
          page: targetPage,
          limit: 10
        })

        setServices((prev) => {
          if (replace) return list

          const ids = new Set(prev.map((s) => s.id))
          const newItems = list.filter((s) => !ids.has(s.id))

          return newItems.length ? [...prev, ...newItems] : prev
        })

        setHasMore(list.length === 10)
        setPage(targetPage)
      } catch (err: unknown) {
        if (replace) setServices([])

        setError(
          err instanceof Error
            ? err.message
            : (API_ERROR_MESSAGES.GET_SERVICES as string)
        )
      } finally {
        setHasLoadedOnce(true)
        setLoading(false)
        setLoadingSource(null)
        isFetching.current = false
      }
    },
    [params]
  )

  useEffect(() => {
    fetchTypeServices()
  }, [fetchTypeServices])

  useEffect(() => {
    setPage(1)
    fetchServices(1, true)
  }, [params, refetchKey, fetchServices])

  /**
   * Scroll infinito
   */
  const lastServiceRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return

      if (observer.current) observer.current.disconnect()

      observer.current = new IntersectionObserver(
        (entries) => {
          const firstEntry = entries[0]

          if (firstEntry.isIntersecting && hasMore && !isFetching.current) {
            fetchServices(nextPageRef.current + 1)
          }
        },
        {
          root: null,
          rootMargin: '300px',
          threshold: 0.1
        }
      )

      if (node) observer.current.observe(node)
    },
    [fetchServices, hasMore, loading]
  )

  /**
   * Caso a tela não tenha scroll ainda
   */
  useEffect(() => {
    if (!loading && hasMore && services.length > 0) {
      const pageHeight = document.documentElement.scrollHeight
      const windowHeight = window.innerHeight

      if (pageHeight <= windowHeight) {
        fetchServices(nextPageRef.current + 1)
      }
    }
  }, [services, loading, hasMore, fetchServices])

  const handleApplyFilters = (newFilters: Filters) => {
    setLoadingSource(FilterLoadingSource.APPLY)
    setFilters(newFilters)
  }

  const handleClearFilters = () => {
    setLoadingSource(FilterLoadingSource.CLEAR)
    setFilters(DEFAULT_FILTERS)
    setRefetchKey((k) => k + 1)
  }

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS)
    setRefetchKey((k) => k + 1)
  }

  const clearSearch = () => router.push('/services')

  const onViewServiceDetails = ({ id }: OnViewDetailsParams) => {
    router.push(`/services/${id}`)
  }

  if (loading && !hasLoadedOnce)
    return (
      <div className="min-h-screen bg-muted/20 pb-20 md:pb-8 flex items-center justify-center">
        <p className="text-muted-foreground">Carregando serviços...</p>
      </div>
    )

  if (error && services.length === 0)
    return (
      <ServicesErrorState
        message={error}
        onRetry={() => setRefetchKey((k) => k + 1)}
      />
    )

  const renderEmptyState = () => {
    if (!loading && services.length === 0) {
      if (hasActiveFilters) return <EmptyFilter onClearFilters={resetFilters} />

      if (searchTerm)
        return (
          <EmptySearch searchTerm={searchTerm} onClearSearch={clearSearch} />
        )

      return <EmptyFilter onClearFilters={resetFilters} showAction={false} />
    }

    return null
  }

  return (
    <div className="min-h-screen bg-muted/20 pb-20 md:pb-8">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
          <aside className="hidden lg:block">
            <FilterSidebar
              appliedFilters={filters}
              onApplyFilters={handleApplyFilters}
              onClearFilters={handleClearFilters}
              typeServiceOptions={typeServiceOptions}
              loading={loading}
              loadingSource={loadingSource}
            />
          </aside>

          <main className="relative">
            <header className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <HeaderServicesPage />

                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filtros
                    </Button>
                  </SheetTrigger>

                  <SheetContent
                    side="left"
                    className="w-[300px] overflow-y-auto"
                  >
                    <SheetHeader>
                      <SheetTitle>Filtros</SheetTitle>
                    </SheetHeader>

                    <div className="mt-6">
                      <FilterSidebar
                        appliedFilters={filters}
                        onApplyFilters={handleApplyFilters}
                        onClearFilters={handleClearFilters}
                        typeServiceOptions={typeServiceOptions}
                        loading={loading}
                        loadingSource={loadingSource}
                      />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              <div
                data-testid="services-count"
                className="text-sm text-muted-foreground"
              >
                {services.length}{' '}
                {pluralize({
                  count: services.length,
                  singular: 'serviço encontrado',
                  plural: 'serviços encontrados'
                })}
              </div>
            </header>

            <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service, index) => {
                const isLastItem = services.length === index + 1

                return (
                  <div
                    key={service.id}
                    ref={isLastItem ? lastServiceRef : null}
                  >
                    <ServiceCard
                      service={service}
                      onViewDetails={onViewServiceDetails}
                    />
                  </div>
                )
              })}
            </section>

            {isFetching.current && (
              <div className="py-8 text-center text-sm text-muted-foreground">
                Carregando mais...
              </div>
            )}

            {renderEmptyState()}
          </main>
        </div>
      </div>
    </div>
  )
}

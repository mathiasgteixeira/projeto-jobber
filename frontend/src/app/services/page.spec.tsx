import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Services from './page'
import { mockServices } from './mocks'
import { servicesApi } from '@/features/services'

const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => ({ get: () => null })
}))

jest.mock('@/features/services/api', () => ({
  servicesApi: {
    getServices: jest.fn(() => Promise.resolve([]))
  },
  ApiError: class ApiError extends Error {
    constructor(message: string) {
      super(message)
      this.name = 'ApiError'
    }
  }
}))

jest.mock('@/features/services', () => {
  const actual = jest.requireActual('@/features/services') as object
  return {
    ...actual,
    typeServicesService: {
      getTypeServices: jest.fn(() => Promise.resolve([]))
    }
  }
})

jest.mock('@/shared/components/ui', () => ({
  ...jest.requireActual('@/shared/components/ui'),
  Sheet: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  SheetContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SheetHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SheetTitle: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SheetTrigger: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  )
}))

describe('Services', () => {
  beforeAll(() => {
    const mockIntersectionObserver = jest.fn(() => ({
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn()
    }))
    Object.defineProperty(window, 'IntersectionObserver', {
      writable: true,
      value: mockIntersectionObserver
    })
  })

  beforeEach(() => {
    mockPush.mockClear()
    ;(servicesApi.getServices as jest.Mock).mockResolvedValue(mockServices)
  })

  const renderComp = () => render(<Services />)

  it('should render page title', async () => {
    renderComp()
    expect(
      await screen.findByRole('heading', { name: /serviços disponíveis/i })
    ).toBeInTheDocument()
  })

  it('should request only open services on list fetch', async () => {
    renderComp()

    await waitFor(() =>
      expect(servicesApi.getServices as jest.Mock).toHaveBeenCalled()
    )

    const firstCallParams = (servicesApi.getServices as jest.Mock).mock
      .calls[0]?.[0]
    expect(firstCallParams).toEqual(expect.objectContaining({ status: 'OPEN' }))
  })

  it('should render subtitle', async () => {
    renderComp()
    expect(
      await screen.findByText(/encontre oportunidades para trabalhar hoje/i)
    ).toBeInTheDocument()
  })

  it('should render Filtros button for mobile', async () => {
    renderComp()
    expect(
      await screen.findByRole('button', { name: /^filtros$/i })
    ).toBeInTheDocument()
  })

  it('should render FilterSidebar (desktop and mobile)', async () => {
    renderComp()
    const typeServiceLabels = await screen.findAllByText(/tipo de serviço/i)
    expect(typeServiceLabels).toHaveLength(2)
  })

  it('should show services count with default filters', async () => {
    renderComp()
    const count = mockServices.length
    const countEl = await screen.findByTestId('services-count')
    expect(countEl.textContent).toMatch(
      new RegExp(`${count}\\s+serviços encontrados`, 'i')
    )
  })

  it('should render a ServiceCard for each filtered service', async () => {
    renderComp()
    const buttons = await screen.findAllByRole('button', {
      name: /ver detalhes/i
    })
    expect(buttons).toHaveLength(mockServices.length)
  })

  it('should display service titles from mock data', async () => {
    renderComp()
    expect(
      await screen.findByText(/desenvolvimento de landing page responsiva/i)
    ).toBeInTheDocument()
  })

  it('should navigate to service details when Ver detalhes is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const buttons = await screen.findAllByRole('button', {
      name: /ver detalhes/i
    })
    await user.click(buttons[0])

    expect(mockPush).toHaveBeenCalledWith(`/services/${mockServices[0].id}`)
  })

  describe('when filters return no services', () => {
    beforeEach(() => {
      ;(servicesApi.getServices as jest.Mock)
        .mockResolvedValueOnce([])
        .mockResolvedValue(mockServices)
    })

    it('should show empty state message and Limpar filtros button', async () => {
      renderComp()

      expect(
        await screen.findByText(
          /nenhum serviço encontrado com os filtros selecionados/i
        )
      ).toBeInTheDocument()
      expect(
        screen.getAllByRole('button', { name: /limpar filtros/i }).length
      ).toBeGreaterThan(0)
    })

    it('should show services again after clicking Limpar filtros', async () => {
      const user = userEvent.setup()
      renderComp()

      expect(
        await screen.findByText(
          /nenhum serviço encontrado com os filtros selecionados/i
        )
      ).toBeInTheDocument()

      const clearButtons = screen.getAllByRole('button', {
        name: /limpar filtros/i
      })
      await user.click(clearButtons[0])

      const count = mockServices.length
      await waitFor(() => {
        const countEl = screen.getByTestId('services-count')
        expect(countEl.textContent).toMatch(
          new RegExp(`${count}\\s+serviços encontrados`, 'i')
        )
      })
      expect(
        screen.queryByText(
          /nenhum serviço encontrado com os filtros selecionados/i
        )
      ).not.toBeInTheDocument()
    })
  })
})

import { render, screen } from '@testing-library/react'
import { AvailableServices } from './available-services'
import { servicesApi } from '@/features/services'

jest.mock('@/features/landing/hooks', () => ({
  useProtectedAction: () => jest.fn()
}))

jest.mock('@/features/services', () => ({
  StatusType: {
    OPEN: 'OPEN',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED'
  },
  servicesApi: {
    getServices: jest.fn()
  },
  ServiceCard: ({ service }: { service: { title: string } }) => (
    <article>
      <h3>{service.title}</h3>
      <button>Ver detalhes</button>
    </article>
  )
}))

const mockedServices = [
  { id: '1', title: 'Serviço 1', status: 'OPEN' },
  { id: '2', title: 'Serviço 2', status: 'IN_PROGRESS' },
  { id: '3', title: 'Serviço 3', status: 'OPEN' },
  { id: '4', title: 'Serviço 4', status: 'OPEN' }
]

describe('AvailableServices Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(servicesApi.getServices as jest.Mock).mockResolvedValue(mockedServices)
  })

  it('should render the main section heading', () => {
    render(<AvailableServices />)

    expect(
      screen.getByRole('heading', {
        name: /serviços disponíveis agora/i,
        level: 2
      })
    ).toBeInTheDocument()
  })

  it('should render the description subtitle', () => {
    render(<AvailableServices />)

    expect(
      screen.getByText(/comece a trabalhar hoje mesmo/i)
    ).toBeInTheDocument()
  })

  it('should render all three service card headings', async () => {
    render(<AvailableServices />)

    expect(
      await screen.findByRole('heading', { name: /serviço 1/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /serviço 3/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /serviço 4/i })
    ).toBeInTheDocument()
  })

  it('should call servicesApi.getServices on mount', () => {
    render(<AvailableServices />)

    expect(servicesApi.getServices).toHaveBeenCalledTimes(1)
  })

  it('should render the "Ver todos os serviços" button', () => {
    render(<AvailableServices />)

    expect(
      screen.getByRole('button', { name: /ver todos os serviços/i })
    ).toBeInTheDocument()
  })

  it('should render three "Ver detalhes" buttons', async () => {
    render(<AvailableServices />)

    await screen.findByRole('heading', { name: /serviço 1/i })
    const buttons = screen.getAllByRole('button', { name: /ver detalhes/i })
    expect(buttons).toHaveLength(3)
  })
})

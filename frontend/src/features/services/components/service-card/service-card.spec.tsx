import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ServiceCard } from './service-card'
import type { Service } from '../../types'
import { StatusType } from '../../enums'

jest.mock('@/shared/lib', () => ({
  ...jest.requireActual('@/shared/lib'),
  formatDeadline: (date: string) =>
    date ? 'Até 19 de fev às 19:59' : 'Sem prazo definido'
}))

const mockService = {
  id: 'service-1',
  title: 'Desenvolvimento de site',
  description: 'Criação de site responsivo com React e Next.js',
  status: 'OPEN' as const,
  price: '1500.50',
  startDate: '2025-02-01T00:00:00.000Z',
  endDate: '2025-02-19T23:59:59.000Z',
  creatorId: 'creator-1',
  typeServiceId: 'type-1',
  selectedUserId: null,
  createdAt: '2025-02-01T10:00:00.000Z',
  updatedAt: '2025-02-01T10:00:00.000Z',
  creator: {
    id: 'creator-1',
    name: 'João Silva',
    avatarUrl: null
  },
  typeService: {
    id: 'type-1',
    name: 'DESENVOLVIMENTO_SOFTWARE',
    label: 'Desenvolvimento de Software'
  },
  address: null,
  completedAt: null,
  candidatures: []
} as Service

describe('ServiceCard', () => {
  const renderComp = (props = {}) => {
    return render(
      <ServiceCard service={mockService} onViewDetails={jest.fn()} {...props} />
    )
  }

  it('should match snapshot', () => {
    const { container } = renderComp()
    expect(container).toMatchSnapshot()
  })

  it('should render título do serviço', () => {
    renderComp()
    expect(
      screen.getByRole('heading', { name: /desenvolvimento de site/i })
    ).toBeInTheDocument()
  })

  it('should render descrição do serviço', () => {
    renderComp()
    expect(
      screen.getByText(/criação de site responsivo com react e next\.js/i)
    ).toBeInTheDocument()
  })

  it('should render categoria do serviço', () => {
    renderComp()
    expect(screen.getByText(/desenvolvimento de software/i)).toBeInTheDocument()
  })

  it('should render nome do contratante', () => {
    renderComp()
    expect(screen.getByText(/joão silva/i)).toBeInTheDocument()
  })

  it('should render prazo de entrega', () => {
    renderComp()
    expect(screen.getByText(/até 19 de fev/i)).toBeInTheDocument()
  })

  it('should render preço formatado', () => {
    renderComp()
    expect(screen.getByText(/R\$ 1\.500,50/)).toBeInTheDocument()
  })

  it('should render inicial do contratante no avatar', () => {
    renderComp()
    expect(screen.getByText('J')).toBeInTheDocument()
  })

  it('should render botão Ver detalhes', () => {
    renderComp()
    expect(
      screen.getByRole('button', { name: /ver detalhes/i })
    ).toBeInTheDocument()
  })

  it('should call onViewDetails with service id when Ver detalhes is clicked', async () => {
    const onViewDetails = jest.fn()
    const user = userEvent.setup()
    renderComp({ onViewDetails })

    await user.click(screen.getByRole('button', { name: /ver detalhes/i }))

    expect(onViewDetails).toHaveBeenCalledTimes(1)
    expect(onViewDetails).toHaveBeenCalledWith({
      id: 'service-1',
      status: StatusType.OPEN
    })
  })

  it('should not throw when Ver detalhes is clicked without onViewDetails', async () => {
    const user = userEvent.setup()
    render(<ServiceCard service={mockService} />)

    await expect(
      user.click(screen.getByRole('button', { name: /ver detalhes/i }))
    ).resolves.not.toThrow()
  })
})

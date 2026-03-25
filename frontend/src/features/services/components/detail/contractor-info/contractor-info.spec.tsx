import { render, screen } from '@testing-library/react'
import { ContractorInfo } from './contractor-info'
import { mockContractorWithAvatar, mockContractorWithoutAvatar } from './mocks'
import userEvent from '@testing-library/user-event'

const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush
  })
}))

describe('ContractorInfo', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render section title Sobre o Contratante', () => {
    render(<ContractorInfo contractor={mockContractorWithAvatar} />)
    expect(
      screen.getByRole('heading', { name: /sobre o contratante/i })
    ).toBeInTheDocument()
  })

  it('should render contractor name', () => {
    render(<ContractorInfo contractor={mockContractorWithAvatar} />)
    expect(screen.getByText('Mariana Costa')).toBeInTheDocument()
  })

  it('should render Ver perfil completo button', () => {
    render(<ContractorInfo contractor={mockContractorWithAvatar} />)
    expect(
      screen.getByRole('button', { name: /ver perfil completo/i })
    ).toBeInTheDocument()
  })

  it('should render contractor name when avatarUrl is null', () => {
    render(<ContractorInfo contractor={mockContractorWithoutAvatar} />)
    expect(screen.getByText('Carlos Silva')).toBeInTheDocument()
  })

  it('should render fallback initial when no avatar', () => {
    render(<ContractorInfo contractor={mockContractorWithoutAvatar} />)
    expect(screen.getByText('C')).toBeInTheDocument()
  })

  it('should call router.push when button is clicked', async () => {
    const user = userEvent.setup()

    render(<ContractorInfo contractor={mockContractorWithAvatar} />)
    const button = await screen.findByRole('button', {
      name: /ver perfil completo/i
    })
    await user.click(button)

    expect(mockPush).toHaveBeenCalledWith('/profile/creator-1')
  })
})

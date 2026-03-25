import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackButton } from './back-button'

const mockBack = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    back: mockBack
  })
}))

describe('BackButton', () => {
  const renderComp = () => render(<BackButton />)

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render button with label', () => {
    renderComp()

    const backButton = screen.getByRole('button', {
      name: /voltar/i
    })
    expect(backButton).toBeInTheDocument()
  })

  it('should call onBack when clicked', async () => {
    const user = userEvent.setup()

    renderComp()

    await user.click(screen.getByRole('button', { name: /voltar/i }))
    expect(mockBack).toHaveBeenCalledTimes(1)
  })
})

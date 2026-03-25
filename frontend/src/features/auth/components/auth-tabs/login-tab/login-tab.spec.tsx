import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs } from '@/shared/components/ui'
import { LoginTab } from './login-tab'

const mockLogin = jest.fn()
const toastErrorMock = jest.fn()

jest.mock('@/features/auth', () => ({
  useAuthContext: () => ({
    login: mockLogin,
    user: null,
    isAuthenticated: false,
    loading: false
  })
}))

jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: (message: string, options?: { description?: string }) =>
      toastErrorMock(message, options)
  }
}))

describe('LoginTab', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    toastErrorMock.mockClear()
  })

  const defaultProps = {
    onSucess: jest.fn()
  }

  const renderComp = (props = {}) => {
    return render(
      <Tabs value="login" defaultValue="login">
        <LoginTab {...defaultProps} {...props} />
      </Tabs>
    )
  }

  it('should render email input', () => {
    renderComp()

    const emailInput = screen.getByLabelText(/email/i)
    expect(emailInput).toBeInTheDocument()
    expect(emailInput).toHaveAttribute('type', 'email')
  })

  it('should render password input', () => {
    renderComp()

    const passwordInput = screen.getByLabelText(/senha/i)
    expect(passwordInput).toBeInTheDocument()
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('should render submit button', () => {
    renderComp()

    const submitButton = screen.getByRole('button', { name: /entrar/i })
    expect(submitButton).toBeInTheDocument()
  })

  it('should update email input when typing', async () => {
    const user = userEvent.setup()

    renderComp()

    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement
    await user.type(emailInput, 'test@example.com')

    expect(emailInput.value).toBe('test@example.com')
  })

  it('should update password input when typing', async () => {
    const user = userEvent.setup()

    renderComp()

    const passwordInput = screen.getByLabelText(/senha/i) as HTMLInputElement
    await user.type(passwordInput, 'password123')

    expect(passwordInput.value).toBe('password123')
  })

  it('should call login and onSucess when form is submitted', async () => {
    const user = userEvent.setup()
    const onSucess = jest.fn()

    renderComp({ onSucess })

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/senha/i)
    const submitButton = screen.getByRole('button', { name: /entrar/i })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    expect(mockLogin).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123'
    })
    expect(onSucess).toHaveBeenCalledTimes(1)
  })

  it('should not call onSucess when onSucess is not provided', async () => {
    const user = userEvent.setup()

    renderComp({ onSucess: undefined })

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/senha/i)
    const submitButton = screen.getByRole('button', { name: /entrar/i })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    expect(mockLogin).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123'
    })
  })

  it('should show error toast when login fails', async () => {
    mockLogin.mockRejectedValueOnce(new Error('Credenciais inválidas'))
    const user = userEvent.setup()

    renderComp()

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/senha/i)
    const submitButton = screen.getByRole('button', { name: /entrar/i })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'wrongpassword')
    await user.click(submitButton)

    expect(toastErrorMock).toHaveBeenCalledWith('Erro ao fazer login', {
      description:
        'Ocorreu um erro ao processar seu login. Verifique suas credenciais e tente novamente.'
    })
  })
})

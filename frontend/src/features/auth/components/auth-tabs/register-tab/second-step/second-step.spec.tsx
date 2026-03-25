import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SecondStep } from './second-step'

const onBackMock = jest.fn()
const onRegisterErrorMock = jest.fn()
const mockPush = jest.fn()
const mockRegister = jest.fn()
const mockSetShowRegisterSuccess = jest.fn()
const toastSuccessMock = jest.fn()
const toastErrorMock = jest.fn()

const defaultFirstStepData = {
  name: 'João Silva',
  cpf: '123.456.789-00',
  phone: '(92) 99999-9999',
  birthDate: '01/01/2000'
}

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush
  })
}))

jest.mock('sonner', () => ({
  toast: {
    success: (
      message: string,
      options?: { description?: string; duration?: number }
    ) => {
      toastSuccessMock(message, options)
    },
    error: (message: string, options?: { description?: string }) => {
      toastErrorMock(message, options)
    }
  }
}))

jest.mock('@/features/auth', () => ({
  useAuthContext: () => ({
    register: mockRegister,
    setShowRegisterSuccess: mockSetShowRegisterSuccess
  })
}))

describe('SecondStep', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    onBackMock.mockClear()
    mockPush.mockClear()
    mockRegister.mockClear()
    mockSetShowRegisterSuccess.mockClear()
    toastSuccessMock.mockClear()
    toastErrorMock.mockClear()
    mockRegister.mockResolvedValue({ id: '1', email: 'test@example.com' })
  })

  const renderComp = (extraProps = {}) => {
    return render(
      <SecondStep
        firstStepData={defaultFirstStepData}
        onBack={onBackMock}
        onRegisterError={onRegisterErrorMock}
        onStep2DataChange={jest.fn()}
        {...extraProps}
      />
    )
  }

  it('should render title and description', () => {
    renderComp()

    expect(screen.getByText(/crie sua conta/i)).toBeInTheDocument()
    expect(
      screen.getByText(/etapa 2 de 2 — dados de acesso/i)
    ).toBeInTheDocument()
  })

  it('should render email input', () => {
    renderComp()

    const emailInput = screen.getByLabelText(/email/i)
    expect(emailInput).toBeInTheDocument()
    expect(emailInput).toHaveAttribute('type', 'email')
    expect(emailInput).toHaveAttribute('placeholder', 'seu@email.com')
  })

  it('should render password input', () => {
    renderComp()

    const passwordInput = screen.getByLabelText('Senha')
    expect(passwordInput).toBeInTheDocument()
    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(passwordInput).toHaveAttribute('placeholder', '••••••••')
  })

  it('should render confirm password input', () => {
    renderComp()

    const confirmPasswordInput = screen.getByLabelText(/confirmar senha/i)
    expect(confirmPasswordInput).toBeInTheDocument()
    expect(confirmPasswordInput).toHaveAttribute('type', 'password')
    expect(confirmPasswordInput).toHaveAttribute('placeholder', '••••••••')
  })

  it('should render back button', () => {
    renderComp()

    const backButton = screen.getByRole('button', { name: /voltar/i })
    expect(backButton).toBeInTheDocument()
  })

  it('should render submit buttons', () => {
    renderComp()

    const submitButtons = screen.getAllByRole('button', {
      name: /criar conta/i
    })
    expect(submitButtons.length).toBe(2)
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

    const passwordInput = screen.getByLabelText('Senha') as HTMLInputElement
    await user.type(passwordInput, 'password123')

    expect(passwordInput.value).toBe('password123')
  })

  it('should update confirm password input when typing', async () => {
    const user = userEvent.setup()
    renderComp()

    const confirmPasswordInput = screen.getByLabelText(
      /confirmar senha/i
    ) as HTMLInputElement
    await user.type(confirmPasswordInput, 'password123')

    expect(confirmPasswordInput.value).toBe('password123')
  })

  it('should call onBack when back button is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const backButton = screen.getByRole('button', { name: /voltar/i })
    await user.click(backButton)

    expect(onBackMock).toHaveBeenCalledTimes(1)
  })

  it('should show success toast and call register when registration succeeds', async () => {
    const user = userEvent.setup()
    renderComp()

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText('Senha')
    const confirmPasswordInput = screen.getByLabelText(/confirmar senha/i)

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'senha123')
    await user.type(confirmPasswordInput, 'senha123')

    const termsLink = screen.getByRole('button', {
      name: /termos de uso e política de privacidade/i
    })
    await user.click(termsLink)

    const acceptTermsButton = await screen.findByRole('button', {
      name: /aceitar termos/i
    })
    await user.click(acceptTermsButton)

    const submitButton = screen.getAllByRole('button', {
      name: /criar conta/i
    })[0]
    await user.click(submitButton)

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalled()
    })
    expect(toastSuccessMock).toHaveBeenCalledWith('Conta criada com sucesso!', {
      description: 'Bem-vindo ao Jobber. Você já pode acessar os serviços.',
      duration: 4000
    })
  })

  it('should show error and not call register when passwords do not match', async () => {
    const user = userEvent.setup()
    renderComp()

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText('Senha')
    const confirmPasswordInput = screen.getByLabelText(/confirmar senha/i)

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'senha123')
    await user.type(confirmPasswordInput, 'outrasenha')

    const termsLink = screen.getByRole('button', {
      name: /termos de uso e política de privacidade/i
    })
    await user.click(termsLink)

    const acceptTermsButton = await screen.findByRole('button', {
      name: /aceitar termos/i
    })
    await user.click(acceptTermsButton)

    const submitButton = screen.getAllByRole('button', {
      name: /criar conta/i
    })[0]
    await user.click(submitButton)

    expect(mockRegister).not.toHaveBeenCalled()
    expect(screen.getByText(/as senhas não coincidem/i)).toBeInTheDocument()
  })

  it('should show error toast when registration fails', async () => {
    mockRegister.mockRejectedValueOnce(new Error('Erro na API'))
    const user = userEvent.setup()
    renderComp()

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText('Senha')
    const confirmPasswordInput = screen.getByLabelText(/confirmar senha/i)

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'senha123')
    await user.type(confirmPasswordInput, 'senha123')

    const termsLink = screen.getByRole('button', {
      name: /termos de uso e política de privacidade/i
    })
    await user.click(termsLink)

    const acceptTermsButton = await screen.findByRole('button', {
      name: /aceitar termos/i
    })
    await user.click(acceptTermsButton)

    const submitButton = screen.getAllByRole('button', {
      name: /criar conta/i
    })[0]
    await user.click(submitButton)

    await waitFor(() => {
      expect(toastErrorMock).toHaveBeenCalledWith('Erro ao criar conta', {
        description: 'Ocorreu um erro ao processar seu cadastro.'
      })
    })
  })
})

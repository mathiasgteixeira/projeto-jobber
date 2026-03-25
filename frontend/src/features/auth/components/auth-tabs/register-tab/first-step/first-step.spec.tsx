import React from 'react'
import { FirstStep } from './first-step'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})

let mockMaskValue = ''

const mockSetValue = jest.fn((value: string) => {
  mockMaskValue = value
})

jest.mock('react-imask', () => ({
  useIMask: jest.fn(() => {
    const ref = React.createRef<HTMLInputElement>()
    return {
      ref: ref as React.MutableRefObject<HTMLInputElement | null>,
      get value() {
        return mockMaskValue
      },
      setValue: (newValue: string) => {
        mockMaskValue = newValue
        mockSetValue(newValue)
      },
      get unmaskedValue() {
        return mockMaskValue.replace(/\D/g, '')
      },
      setUnmaskedValue: jest.fn(),
      maskRef: React.createRef(),
      get typedValue() {
        return mockMaskValue
      },
      setTypedValue: jest.fn()
    }
  })
}))

const onNextMock = jest.fn()

describe('FirstStep', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    consoleSpy.mockClear()
    mockMaskValue = ''
  })

  afterAll(() => {
    consoleSpy.mockRestore()
  })

  const renderComp = (props = {}) => {
    return render(<FirstStep onNext={onNextMock} {...props} />)
  }

  it('should render title and description', () => {
    renderComp()

    expect(screen.getByText(/crie sua conta/i)).toBeInTheDocument()
    expect(
      screen.getByText(/etapa 1 de 2 — informações pessoais/i)
    ).toBeInTheDocument()
  })

  it('should render name input', () => {
    renderComp()

    const nameInput = screen.getByLabelText(/nome completo/i)
    expect(nameInput).toBeInTheDocument()
    expect(nameInput).toHaveAttribute('type', 'text')
    expect(nameInput).toHaveAttribute('placeholder', 'Seu nome')
  })

  it('should render CPF input', () => {
    renderComp()

    const cpfInput = screen.getByLabelText(/cpf/i)
    expect(cpfInput).toBeInTheDocument()
    expect(cpfInput).toHaveAttribute('type', 'text')
  })

  it('should render phone input', () => {
    renderComp()

    const phoneInput = screen.getByLabelText(/telefone/i)
    expect(phoneInput).toBeInTheDocument()
  })

  it('should render birthdate input', () => {
    renderComp()

    const birthdateInput = screen.getByLabelText(/data de nascimento/i)
    expect(birthdateInput).toBeInTheDocument()
    expect(birthdateInput).toHaveAttribute('type', 'text')
  })

  it('should render desktop buttons', () => {
    renderComp()

    const backButton = screen.getByRole('button', {
      name: /voltar para login/i
    })
    const continueButtons = screen.getAllByRole('button', {
      name: /continuar/i
    })

    expect(backButton).toBeInTheDocument()
    expect(continueButtons.length).toBe(2)
  })

  it('should render mobile buttons', () => {
    renderComp()

    const allBackButtons = screen.getAllByRole('button', { name: /voltar/i })
    const continueButtons = screen.getAllByRole('button', {
      name: /continuar/i
    })

    expect(allBackButtons.length).toBe(2)
    expect(continueButtons.length).toBe(2)
  })

  it('should update name input when typing', async () => {
    const user = userEvent.setup()
    renderComp()

    const nameInput = screen.getByLabelText(
      /nome completo/i
    ) as HTMLInputElement
    await user.type(nameInput, 'João Silva')

    expect(nameInput.value).toBe('João Silva')
  })

  it('should update CPF input when typing', async () => {
    const user = userEvent.setup()
    renderComp()

    const cpfInput = screen.getByLabelText(/cpf/i) as HTMLInputElement
    await user.type(cpfInput, '123.456.789-00')

    expect(cpfInput).toBeInTheDocument()
    expect(cpfInput).toHaveValue('123.456.789-00')
  })

  it('should update phone input when typing', async () => {
    const user = userEvent.setup()
    renderComp()

    const phoneInput = screen.getByLabelText(/telefone/i) as HTMLInputElement
    await user.type(phoneInput, '99999-9999')

    expect(phoneInput).toBeInTheDocument()
    expect(phoneInput).toHaveValue('99999-9999')
  })

  it('should update birthdate input when typing', async () => {
    const user = userEvent.setup()
    renderComp()

    const birthdateInput = screen.getByLabelText(
      /data de nascimento/i
    ) as HTMLInputElement
    await user.type(birthdateInput, '01/01/2000')

    expect(birthdateInput).toBeInTheDocument()
    expect(birthdateInput).toHaveValue('01/01/2000')
  })

  it('should call onNext with form values when Continuar is clicked', async () => {
    const user = userEvent.setup()
    mockMaskValue = '123.456.789-00'
    renderComp()

    const nameInput = screen.getByLabelText(/nome completo/i)
    await user.type(nameInput, 'João Silva')

    const continueButton = screen.getAllByRole('button', {
      name: /continuar/i
    })[0]
    await user.click(continueButton)

    expect(onNextMock).toHaveBeenCalled()
    const callArg = onNextMock.mock.calls[0][0]
    expect(callArg.name).toBe('João Silva')
  })

  it('should call onBackToLogin when Voltar para login is clicked', async () => {
    const onBackToLoginMock = jest.fn()
    const user = userEvent.setup()
    renderComp({ onBackToLogin: onBackToLoginMock })

    const backButton = screen.getByRole('button', {
      name: /voltar para login/i
    })
    await user.click(backButton)

    expect(onBackToLoginMock).toHaveBeenCalledTimes(1)
  })
})

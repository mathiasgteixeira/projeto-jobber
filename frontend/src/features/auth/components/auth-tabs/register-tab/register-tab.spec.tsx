import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs } from '@/shared/components/ui'
import { TabType } from '@/features/auth/enums'
import { RegisterTab } from './register-tab'

const mockFirstStepData = {
  name: 'João Silva',
  cpf: '123.456.789-00',
  phone: '(92) 99999-9999',
  birthDate: '01/01/2000'
}

jest.mock('./first-step', () => ({
  FirstStep: ({
    onNext
  }: {
    onNext: (data: typeof mockFirstStepData) => void
  }) => (
    <div data-testid="first-step">
      <span>Etapa 1 de 2 — Informações pessoais</span>
      <button type="button" onClick={() => onNext(mockFirstStepData)}>
        Continuar
      </button>
    </div>
  )
}))

jest.mock('./second-step', () => ({
  SecondStep: ({
    firstStepData,
    onBack
  }: {
    firstStepData: typeof mockFirstStepData
    onBack: () => void
    onRegisterError?: (err: unknown) => void
    initialStep2Data?: unknown
    onStep2DataChange?: (data: unknown) => void
  }) => (
    <div data-testid="second-step">
      <span>Etapa 2 de 2 — Dados de acesso</span>
      <button type="button" onClick={onBack}>
        Voltar
      </button>
      <span data-testid="first-step-name">{firstStepData.name}</span>
    </div>
  )
}))

const renderComp = () =>
  render(
    <Tabs value={TabType.REGISTER} defaultValue={TabType.REGISTER}>
      <RegisterTab />
    </Tabs>
  )

describe('RegisterTab', () => {
  it('should render first step initially', () => {
    renderComp()

    expect(
      screen.getByText(/etapa 1 de 2 — informações pessoais/i)
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /continuar/i })
    ).toBeInTheDocument()
  })

  it('should show second step and pass first step data when Continuar is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    await user.click(screen.getByRole('button', { name: /continuar/i }))

    expect(
      screen.getByText(/etapa 2 de 2 — dados de acesso/i)
    ).toBeInTheDocument()
    expect(screen.getByTestId('first-step-name')).toHaveTextContent(
      mockFirstStepData.name
    )
  })

  it('should show first step again when Voltar is clicked on second step', async () => {
    const user = userEvent.setup()
    renderComp()

    await user.click(screen.getByRole('button', { name: /continuar/i }))
    expect(
      screen.getByText(/etapa 2 de 2 — dados de acesso/i)
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /voltar/i }))

    expect(
      screen.getByText(/etapa 1 de 2 — informações pessoais/i)
    ).toBeInTheDocument()
  })
})

import { render, screen } from '@testing-library/react'
import { Services } from './services'

jest.mock('@/features/landing/hooks', () => ({
  useProtectedAction: () => jest.fn()
}))

describe('Services Component', () => {
  const renderComp = () => render(<Services />)
  it('should render the services heading', () => {
    renderComp()

    expect(
      screen.getByRole('heading', { name: /o que você deseja fazer hoje/i })
    ).toBeInTheDocument()
  })

  it('should render the 3 service cards', () => {
    renderComp()

    expect(
      screen.getByRole('heading', { name: /buscar serviços/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /criar um serviço/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /como funciona/i })
    ).toBeInTheDocument()
  })
})

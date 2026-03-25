import { render, screen } from '@testing-library/react'
import { Header } from './header'
import { StatusType } from '@/features/services/enums'

describe('Header', () => {
  it('should render title Orçamento estimado', () => {
    render(<Header status={StatusType.OPEN} />)

    expect(
      screen.getByRole('heading', { name: /orçamento estimado/i })
    ).toBeInTheDocument()
  })

  it('should render title Valor final pago', () => {
    render(<Header status={StatusType.COMPLETED} />)

    expect(
      screen.getByRole('heading', { name: /valor final pago/i })
    ).toBeInTheDocument()
  })
})

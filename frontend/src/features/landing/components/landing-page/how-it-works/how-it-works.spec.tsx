import { render, screen } from '@testing-library/react'
import { HowItWorks } from './how-it-works'

describe('HowItWorks Component', () => {
  it('should render the main section heading', () => {
    render(<HowItWorks />)

    expect(
      screen.getByRole('heading', {
        name: /como funciona o jobber/i,
        level: 2
      })
    ).toBeInTheDocument()
  })

  it('should render the description subtitle', () => {
    render(<HowItWorks />)

    expect(screen.getByText(/simples, rápido e seguro/i)).toBeInTheDocument()
  })

  it('should render all three steps headings', () => {
    render(<HowItWorks />)

    expect(
      screen.getByRole('heading', {
        name: /cadastre-se gratuitamente/i,
        level: 3
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { name: /busque ou publique/i, level: 3 })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { name: /trabalhe e seja pago/i, level: 3 })
    ).toBeInTheDocument()
  })
})

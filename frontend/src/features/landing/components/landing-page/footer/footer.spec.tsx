import { render, screen } from '@testing-library/react'
import { Footer } from './footer'

describe('Footer Component', () => {
  const renderComp = () => render(<Footer onStartNow={jest.fn()} />)
  it('should render the main heading', () => {
    renderComp()

    expect(
      screen.getByRole('heading', {
        name: /pronto para começar\?/i,
        level: 2
      })
    ).toBeInTheDocument()
  })

  it('should render the description text', () => {
    renderComp()

    expect(
      screen.getByText(
        /junte-se a milhares de profissionais e empresas que já estão usando o jobber/i
      )
    ).toBeInTheDocument()
  })

  it('should render the CTA button', () => {
    renderComp()

    expect(
      screen.getByRole('button', { name: /começar agora/i })
    ).toBeInTheDocument()
  })
})

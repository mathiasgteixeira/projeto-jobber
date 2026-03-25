import { render, screen } from '@testing-library/react'
import { Hero } from './hero'

describe('Hero Component', () => {
  it('should render the main heading', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', {
        name: /encontre serviços ou profissionais prontos para trabalhar hoje/i,
        level: 1
      })
    ).toBeInTheDocument()
  })

  it('should render the description paragraph', () => {
    render(<Hero />)

    expect(
      screen.getByText(
        /a plataforma que conecta quem precisa com quem faz acontecer/i
      )
    ).toBeInTheDocument()
  })

  it('should render the CTA button with icon', () => {
    render(<Hero />)

    const button = screen.getByRole('button', { name: /quero participar/i })
    expect(button).toBeInTheDocument()
  })
})

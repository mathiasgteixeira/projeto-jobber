import { render, screen } from '@testing-library/react'
import { Header } from './header'
import type { HeaderProps } from './header'

const defaultProps = {
  title: 'Desenvolvimento de Landing Page',
  categoryLabel: 'Desenvolvimento de Software',
  statusLabel: 'Aberto',
  publishedAt: '1 de fev de 2025 às 10:00',
  location: 'Manaus',
  deadline: 'Até 9 de fev às 19:59'
} as HeaderProps

describe('Header', () => {
  const renderComp = (props: HeaderProps) => render(<Header {...props} />)
  it('should render title', () => {
    renderComp(defaultProps)
    const title = screen.getByRole('heading', {
      name: /desenvolvimento de landing page/i
    })
    expect(title).toBeInTheDocument()
  })

  it('should render category and status badges', () => {
    renderComp(defaultProps)

    const category = screen.getByText('Desenvolvimento de Software')
    expect(category).toBeInTheDocument()

    const status = screen.getByText('Aberto')
    expect(status).toBeInTheDocument()
  })

  it('should render published date, location and deadline', () => {
    renderComp(defaultProps)

    const publishedDate = screen.getByText(/Publicação:/i)
    expect(publishedDate).toBeInTheDocument()

    const location = screen.getByText('Manaus')
    expect(location).toBeInTheDocument()

    const deadline = screen.getByText(/Prazo:/i)
    expect(deadline).toBeInTheDocument()
  })
})

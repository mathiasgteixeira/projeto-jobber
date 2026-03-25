import { render, screen } from '@testing-library/react'
import { Description } from './description'

describe('Description', () => {
  const renderComp = (descriptionProps: string) =>
    render(<Description description={descriptionProps} />)

  it('should render section title', () => {
    renderComp('Texto do projeto.')

    const title = screen.getByRole('heading', { name: /detalhes do projeto/i })
    expect(title).toBeInTheDocument()
  })

  it('should render description text', () => {
    const text = 'Preciso de um desenvolvedor para criar uma landing page.'
    renderComp(text)

    const descriptionText = screen.getByText(text)
    expect(descriptionText).toBeInTheDocument()
  })
})

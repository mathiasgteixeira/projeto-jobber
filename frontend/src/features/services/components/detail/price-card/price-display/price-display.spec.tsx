import { render, screen } from '@testing-library/react'
import { PriceDisplay } from './price-display'

describe('PriceDisplay', () => {
  it('should render formatted price', () => {
    render(<PriceDisplay price={2500} />)
    expect(screen.getByText('R$ 2.500,00')).toBeInTheDocument()
  })

  it('should render disclaimer text', () => {
    render(<PriceDisplay price={100} />)
    expect(
      screen.getByText(/pagamento seguro garantido pelo jobber/i)
    ).toBeInTheDocument()
  })

  it('should format price with two decimals', () => {
    render(<PriceDisplay price={99.5} />)
    expect(screen.getByText('R$ 99,50')).toBeInTheDocument()
  })
})

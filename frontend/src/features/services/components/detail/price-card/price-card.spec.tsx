import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PriceCard } from './price-card'
import { StatusType } from '@/features/services/enums'

describe('PriceCard', () => {
  const renderComp = (props = {}) => {
    return render(
      <PriceCard
        price={2500}
        isOwner={false}
        hasApplied={false}
        handleApply={jest.fn()}
        onEditService={jest.fn()}
        status={StatusType.OPEN}
        {...props}
      />
    )
  }
  it('should render title, price and disclaimer', () => {
    renderComp()

    expect(
      screen.getByRole('heading', { name: /orçamento estimado/i })
    ).toBeInTheDocument()
    expect(screen.getByText('R$ 2.500,00')).toBeInTheDocument()
    expect(
      screen.getByText(/pagamento seguro garantido pelo jobber/i)
    ).toBeInTheDocument()
  })

  it('should render Candidatar-se agora when not owner', () => {
    renderComp()

    expect(
      screen.getByRole('button', { name: /candidatar-se agora/i })
    ).toBeInTheDocument()
    expect(
      screen.getByText(/chat com o contratante será liberado/i)
    ).toBeInTheDocument()
  })

  it('should render Editar serviço when isOwner', () => {
    renderComp({ isOwner: true })

    expect(
      screen.getByRole('button', { name: /editar serviço/i })
    ).toBeInTheDocument()
    expect(
      screen.queryByText(/chat com o contratante/i)
    ).not.toBeInTheDocument()
  })

  it('should call handleApply when Candidatar-se agora is clicked', async () => {
    const handleApply = jest.fn()
    const user = userEvent.setup()

    renderComp({ handleApply, hasApplied: false })

    await user.click(
      screen.getByRole('button', { name: /candidatar-se agora/i })
    )
    expect(handleApply).toHaveBeenCalledTimes(1)
  })

  it('should show Candidatura Enviada when hasApplied', () => {
    renderComp({ hasApplied: true })

    expect(
      screen.getByRole('button', { name: /candidatura enviada/i })
    ).toBeInTheDocument()
  })
})

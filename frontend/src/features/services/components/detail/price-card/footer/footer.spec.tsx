import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Footer } from './footer'

const defaultProps = {
  isOwner: false,
  hasApplied: false,
  isRejected: false,
  onApply: jest.fn(),
  onEditService: jest.fn()
}

describe('Footer', () => {
  it('should render Editar serviço when isOwner', () => {
    render(<Footer {...defaultProps} isOwner />)
    expect(
      screen.getByRole('button', { name: /editar serviço/i })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /candidatar-se agora/i })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByText(/chat com o contratante/i)
    ).not.toBeInTheDocument()
  })

  it('should render Candidatar-se agora when not owner and not applied', () => {
    render(<Footer {...defaultProps} />)
    expect(
      screen.getByRole('button', { name: /candidatar-se agora/i })
    ).toBeInTheDocument()
    expect(
      screen.getByText(/o chat com o contratante será liberado/i)
    ).toBeInTheDocument()
  })

  it('should render Candidatura Enviada when hasApplied', () => {
    render(<Footer {...defaultProps} hasApplied />)
    expect(
      screen.getByRole('button', { name: /candidatura enviada/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /candidatura enviada/i })
    ).toBeDisabled()
  })

  it('should call onApply when Candidatar-se agora is clicked', async () => {
    const onApply = jest.fn()
    const user = userEvent.setup()
    render(<Footer {...defaultProps} onApply={onApply} />)
    await user.click(
      screen.getByRole('button', { name: /candidatar-se agora/i })
    )
    expect(onApply).toHaveBeenCalledTimes(1)
  })

  it('should not show chat message when isOwner', () => {
    render(<Footer {...defaultProps} isOwner />)
    expect(
      screen.queryByText(/chat com o contratante/i)
    ).not.toBeInTheDocument()
  })

  it('should render Candidatura Recusada when isRejected', () => {
    render(<Footer {...defaultProps} hasApplied isRejected />)
    expect(
      screen.getByRole('button', { name: /candidatura recusada/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /candidatura recusada/i })
    ).toBeDisabled()
  })

  it('should not show chat message when isRejected', () => {
    render(<Footer {...defaultProps} hasApplied isRejected />)
    expect(
      screen.queryByText(/chat com o contratante/i)
    ).not.toBeInTheDocument()
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TermsOfUseModal } from './terms-of-use-modal'

describe('TermsOfUseModal', () => {
  const onCloseMock = jest.fn()
  const onAcceptMock = jest.fn()

  const renderComp = (props?: { isOpen?: boolean }) => {
    return render(
      <TermsOfUseModal
        isOpen={props?.isOpen ?? true}
        onClose={onCloseMock}
        onAccept={onAcceptMock}
      />
    )
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should not render when isOpen is false', () => {
    renderComp({ isOpen: false })

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(
      screen.queryByText(/termos de uso do jobber/i)
    ).not.toBeInTheDocument()
  })

  it('should render modal when isOpen is true', () => {
    renderComp({ isOpen: true })

    expect(
      screen.getByRole('heading', { name: /termos de uso do jobber/i })
    ).toBeInTheDocument()
  })

  it('should match snapshot when open', () => {
    renderComp({ isOpen: true })
    const modalRoot = document.body.lastElementChild
    expect(modalRoot).toMatchSnapshot()
  })

  it('should render title', () => {
    renderComp()

    expect(
      screen.getByRole('heading', { name: /termos de uso do jobber/i })
    ).toBeInTheDocument()
  })

  it('should render first section heading', () => {
    renderComp()

    expect(
      screen.getByRole('heading', { name: /1\. aceitação dos termos/i })
    ).toBeInTheDocument()
  })

  it('should render section 7 Privacidade e Dados', () => {
    renderComp()

    expect(
      screen.getByRole('heading', { name: /7\. privacidade e dados/i })
    ).toBeInTheDocument()
  })

  it('should render Fechar button', () => {
    renderComp()

    expect(screen.getByRole('button', { name: /fechar/i })).toBeInTheDocument()
  })

  it('should render Aceitar Termos button', () => {
    renderComp()

    expect(
      screen.getByRole('button', { name: /aceitar termos/i })
    ).toBeInTheDocument()
  })

  it('should call onClose when Fechar button is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const closeButton = screen.getByRole('button', { name: /fechar/i })
    await user.click(closeButton)

    expect(onCloseMock).toHaveBeenCalledTimes(1)
  })

  it('should call onAccept when Aceitar Termos button is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const acceptButton = screen.getByRole('button', { name: /aceitar termos/i })
    await user.click(acceptButton)

    expect(onAcceptMock).toHaveBeenCalledTimes(1)
  })

  it('should call onClose when header close (X) button is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const buttons = screen.getAllByRole('button')
    const headerCloseButton = buttons[0]
    await user.click(headerCloseButton)

    expect(onCloseMock).toHaveBeenCalledTimes(1)
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TermsOfUseCheckbox } from './terms-of-use-checkbox'

describe('TermsOfUseCheckbox', () => {
  const setAcceptedTermsMock = jest.fn()
  const handleOpenTermsMock = jest.fn()

  const renderComp = (props?: {
    acceptedTerms?: boolean
    hasOpenedTerms?: boolean
  }) => {
    return render(
      <TermsOfUseCheckbox
        acceptedTerms={props?.acceptedTerms ?? false}
        setAcceptedTerms={setAcceptedTermsMock}
        hasOpenedTerms={props?.hasOpenedTerms ?? false}
        handleOpenTerms={handleOpenTermsMock}
      />
    )
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should match snapshot', () => {
    const { container } = renderComp()
    expect(container).toMatchSnapshot()
  })

  it('should render checkbox with label text', () => {
    renderComp()

    expect(
      screen.getByRole('checkbox', { name: /li e concordo com os/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/li e concordo com os/i)).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: /termos de uso e política de privacidade/i
      })
    ).toBeInTheDocument()
  })

  it('should render checkbox unchecked when acceptedTerms is false', () => {
    renderComp({ acceptedTerms: false })

    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
  })

  it('should render checkbox checked when acceptedTerms is true', () => {
    renderComp({ acceptedTerms: true })

    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeChecked()
  })

  it('should render checkbox disabled when hasOpenedTerms is false', () => {
    renderComp({ hasOpenedTerms: false })

    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeDisabled()
  })

  it('should render checkbox enabled when hasOpenedTerms is true', () => {
    renderComp({ hasOpenedTerms: true })

    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeDisabled()
  })

  it('should call handleOpenTerms when terms link is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const termsButton = screen.getByRole('button', {
      name: /termos de uso e política de privacidade/i
    })
    await user.click(termsButton)

    expect(handleOpenTermsMock).toHaveBeenCalledTimes(1)
  })

  it('should call setAcceptedTerms when checkbox is toggled', async () => {
    const user = userEvent.setup()
    renderComp({ hasOpenedTerms: true })

    const checkbox = screen.getByRole('checkbox')
    await user.click(checkbox)

    expect(setAcceptedTermsMock).toHaveBeenCalledWith(true)
  })

  it('should apply disabled label style when hasOpenedTerms is false', () => {
    renderComp({ hasOpenedTerms: false })

    const label = screen.getByText(/li e concordo com os/i).closest('label')
    expect(label).toHaveClass('cursor-not-allowed', 'text-gray-400')
  })

  it('should apply enabled label style when hasOpenedTerms is true', () => {
    renderComp({ hasOpenedTerms: true })

    const label = screen.getByText(/li e concordo com os/i).closest('label')
    expect(label).toHaveClass('cursor-pointer')
  })
})

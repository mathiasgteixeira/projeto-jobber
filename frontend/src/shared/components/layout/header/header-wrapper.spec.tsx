import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HeaderWrapper } from './header-wrapper'

jest.mock('./header', () => ({
  Header: (props: { onLoginClick: () => void }) => (
    <header>
      <button onClick={props.onLoginClick} aria-label="login button!">
        login button!
      </button>
    </header>
  )
}))

jest.mock('@/features/services', () => {
  const actual = jest.requireActual('@/features/services')
  return {
    ...actual,
    CreateServiceModal: () => null
  }
})

const pushMock = jest.fn()
const usePathnameMock = jest.fn()
const useSearchParamsMock = jest.fn()
const mockUseAuthContext = jest.fn()

jest.mock('@/features/auth', () => ({
  useAuthContext: () => mockUseAuthContext()
}))

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
  usePathname: () => usePathnameMock(),
  useSearchParams: () => useSearchParamsMock()
}))

describe('HeaderWrapper', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    useSearchParamsMock.mockReturnValue({ get: () => null })
    mockUseAuthContext.mockReturnValue({
      user: null,
      isAuthenticated: false
    })
  })

  it('should render header when not in auth view', () => {
    usePathnameMock.mockReturnValue('/')

    render(<HeaderWrapper />)

    expect(
      screen.getByRole('button', { name: /login button!/i })
    ).toBeInTheDocument()
  })

  it('should not render header when in auth view', () => {
    usePathnameMock.mockReturnValue('/auth')

    const { container } = render(<HeaderWrapper />)

    expect(container).toBeEmptyDOMElement()
  })

  it('should call push to /auth when login button is clicked', async () => {
    usePathnameMock.mockReturnValue('/')

    render(<HeaderWrapper />)

    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /login button!/i }))

    expect(pushMock).toHaveBeenCalledWith('/auth')
    expect(pushMock).toHaveBeenCalledTimes(1)
  })

  it('should not render header when in auth view with nested routes', () => {
    usePathnameMock.mockReturnValue('/auth/reset')

    const { container } = render(<HeaderWrapper />)
    expect(container).toBeEmptyDOMElement()
  })
})

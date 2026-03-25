import { render, screen } from '@testing-library/react'
import { RequireAuth } from './require-auth'

const replaceMock = jest.fn()
const pathnameMock = '/services'

jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: replaceMock }),
  usePathname: () => pathnameMock
}))

const toastInfoMock = jest.fn()
jest.mock('sonner', () => ({
  toast: { info: (...args: unknown[]) => toastInfoMock(...args) }
}))

const mockUseAuthContext = jest.fn()
jest.mock('@/features/auth', () => ({
  useAuthContext: () => mockUseAuthContext()
}))

describe('RequireAuth', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComp = (message?: string) =>
    render(
      <RequireAuth message={message}>
        <div data-testid="protected">Conteúdo protegido</div>
      </RequireAuth>
    )

  it('should render children when authenticated and auth is initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: true,
      isAuthInitialized: true
    })

    renderComp()

    expect(screen.getByTestId('protected')).toBeInTheDocument()
    expect(screen.getByText('Conteúdo protegido')).toBeInTheDocument()
    expect(replaceMock).not.toHaveBeenCalled()
  })

  it('should render nothing when auth is not initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: true,
      isAuthInitialized: false
    })

    const { container } = renderComp()

    expect(screen.queryByTestId('protected')).not.toBeInTheDocument()
    expect(container.firstChild).toBeNull()
    expect(replaceMock).not.toHaveBeenCalled()
  })

  it('should render nothing when not authenticated', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: false,
      isAuthInitialized: true
    })

    const { container } = renderComp()

    expect(screen.queryByTestId('protected')).not.toBeInTheDocument()
    expect(container.firstChild).toBeNull()
  })

  it('should redirect to /auth with redirect param when not authenticated and initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: false,
      isAuthInitialized: true
    })

    renderComp()

    expect(replaceMock).toHaveBeenCalledTimes(1)
    expect(replaceMock).toHaveBeenCalledWith(
      '/auth?redirect=' + encodeURIComponent('/services')
    )
  })

  it('should show toast when message is provided and user is not logged in', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: false,
      isAuthInitialized: true
    })

    renderComp('Faça login para acessar')
    expect(toastInfoMock).toHaveBeenCalledTimes(1)
    expect(toastInfoMock).toHaveBeenCalledWith('Faça login para acessar')
  })

  it('should not show toast when message is not provided', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: false,
      isAuthInitialized: true
    })

    renderComp()

    expect(toastInfoMock).not.toHaveBeenCalled()
  })
})

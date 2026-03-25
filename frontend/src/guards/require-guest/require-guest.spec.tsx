import { render, screen } from '@testing-library/react'
import { RequireGuest } from './require-guest'

const replaceMock = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: replaceMock })
}))

const mockUseAuthContext = jest.fn()
jest.mock('@/features/auth', () => ({
  useAuthContext: () => mockUseAuthContext()
}))

describe('RequireGuest', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComp = (content?: string) =>
    render(
      <RequireGuest>
        <div data-testid="guest-content">{content ?? 'Conteúdo'}</div>
      </RequireGuest>
    )

  it('should render children when not authenticated and auth is initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: false,
      isAuthInitialized: true
    })

    renderComp('Página de login')

    expect(screen.getByTestId('guest-content')).toBeInTheDocument()
    expect(screen.getByText('Página de login')).toBeInTheDocument()
    expect(replaceMock).not.toHaveBeenCalled()
  })

  it('should render nothing when auth is not initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: false,
      isAuthInitialized: false
    })

    const { container } = renderComp()

    expect(screen.queryByTestId('guest-content')).not.toBeInTheDocument()
    expect(container.firstChild).toBeNull()
    expect(replaceMock).not.toHaveBeenCalled()
  })

  it('should render nothing when authenticated (and not showRegisterSuccess)', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: true,
      isAuthInitialized: true,
      showRegisterSuccess: false
    })

    const { container } = renderComp()

    expect(screen.queryByTestId('guest-content')).not.toBeInTheDocument()
    expect(container.firstChild).toBeNull()
  })

  it('should redirect to /services when authenticated and initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: true,
      isAuthInitialized: true,
      showRegisterSuccess: false
    })

    renderComp()

    expect(replaceMock).toHaveBeenCalledTimes(1)
    expect(replaceMock).toHaveBeenCalledWith('/services')
  })

  it('should render children when authenticated but showRegisterSuccess is true (tela de sucesso)', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: true,
      isAuthInitialized: true,
      showRegisterSuccess: true
    })

    renderComp('Conta criada com sucesso!')

    expect(screen.getByTestId('guest-content')).toBeInTheDocument()
    expect(screen.getByText('Conta criada com sucesso!')).toBeInTheDocument()
    expect(replaceMock).not.toHaveBeenCalled()
  })
})

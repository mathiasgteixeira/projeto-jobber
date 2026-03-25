import { render, screen } from '@testing-library/react'
import { RedirectIfAuth } from './redirect-if-auth'

const replaceMock = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: replaceMock })
}))

const mockUseAuthContext = jest.fn()
jest.mock('@/features/auth', () => ({
  useAuthContext: () => mockUseAuthContext()
}))

describe('RedirectIfAuth', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComp = () =>
    render(
      <RedirectIfAuth>
        <div data-testid="child">Conteúdo da landing</div>
      </RedirectIfAuth>
    )

  it('should render children when not authenticated and auth is initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: false,
      isAuthInitialized: true
    })

    renderComp()

    expect(screen.getByTestId('child')).toBeInTheDocument()
    expect(screen.getByText('Conteúdo da landing')).toBeInTheDocument()
    expect(replaceMock).not.toHaveBeenCalled()
  })

  it('should render nothing when auth is not initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: false,
      isAuthInitialized: false
    })

    const { container } = renderComp()

    expect(screen.queryByTestId('child')).not.toBeInTheDocument()
    expect(container.firstChild).toBeNull()
    expect(replaceMock).not.toHaveBeenCalled()
  })

  it('should render nothing when authenticated', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: true,
      isAuthInitialized: true
    })

    const { container } = renderComp()

    expect(screen.queryByTestId('child')).not.toBeInTheDocument()
    expect(container.firstChild).toBeNull()
  })

  it('should redirect to /services when authenticated and initialized', () => {
    mockUseAuthContext.mockReturnValue({
      isAuthenticated: true,
      isAuthInitialized: true
    })

    renderComp()

    expect(replaceMock).toHaveBeenCalledTimes(1)
    expect(replaceMock).toHaveBeenCalledWith('/services')
  })
})

import { renderHook } from '@testing-library/react'
import { AuthProvider, useAuthContext } from '.'

jest.mock('../api', () => ({
  authService: { login: jest.fn(), logout: jest.fn() },
  usersService: {
    registerUser: jest.fn(),
    getMe: jest.fn(() => Promise.resolve(null))
  }
}))

describe('useAuthContext', () => {
  const renderHookWithWrapper = () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    )
    return renderHook(() => useAuthContext(), { wrapper })
  }

  it('should return auth context when used inside AuthProvider', () => {
    const { result } = renderHookWithWrapper()

    expect(result.current).toHaveProperty('user')
    expect(result.current).toHaveProperty('isAuthenticated')
    expect(result.current).toHaveProperty('isAuthInitialized')
    expect(result.current).toHaveProperty('login')
    expect(result.current).toHaveProperty('register')
    expect(result.current).toHaveProperty('logout')
    expect(result.current).toHaveProperty('showRegisterSuccess')
    expect(result.current).toHaveProperty('setShowRegisterSuccess')
    expect(result.current).toHaveProperty('loading')
  })

  it('should return correct initial values', () => {
    const { result } = renderHookWithWrapper()

    expect(result.current.user).toBeNull()
    expect(result.current.isAuthenticated).toBe(false)
    expect(result.current.showRegisterSuccess).toBe(false)
    expect(result.current.loading).toBe(false)
    expect(typeof result.current.login).toBe('function')
    expect(typeof result.current.register).toBe('function')
    expect(typeof result.current.logout).toBe('function')
    expect(typeof result.current.setShowRegisterSuccess).toBe('function')
  })
})

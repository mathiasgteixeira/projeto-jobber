import type { LoginType, RegisterType, UserType } from '../types'
import { act, render, renderHook, screen } from '@testing-library/react'
import { AuthProvider, useAuthContext } from '.'

const mockLoginUser: UserType = {
  name: 'Bia',
  email: 'test@example.com',
  cpf: '123.456.789-10',
  phone: '92912345678',
  birthDate: '30/01/1999'
}

jest.mock('../api', () => ({
  authService: {
    login: jest.fn((body: { email: string; password: string }) =>
      Promise.resolve({
        ...mockLoginUser,
        email: body.email
      })
    ),
    logout: jest.fn(() => Promise.resolve())
  },
  usersService: {
    registerUser: jest.fn(
      (body: {
        name: string
        email: string
        cpf: string
        phone: string
        birthDate: string
        password: string
      }) =>
        Promise.resolve({
          name: body.name,
          email: body.email,
          cpf: body.cpf,
          phone: body.phone,
          birthDate: body.birthDate
        })
    ),
    getMe: jest.fn(() => Promise.resolve(null))
  }
}))

describe('AuthProvider', () => {
  const mockUserData: UserType = {
    name: 'bia test',
    email: 'bia@example.com',
    cpf: '123.456.789-00',
    phone: '92987654321',
    birthDate: '30/01/1999'
  }

  const renderHookWithWrapper = () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    )

    return renderHook(() => useAuthContext(), { wrapper })
  }

  describe('initial state', () => {
    it('should start with null user', () => {
      const { result } = renderHookWithWrapper()

      expect(result.current.user).toBeNull()
      expect(result.current.isAuthenticated).toBe(false)
    })

    it('should start with showRegisterSuccess false', () => {
      const { result } = renderHookWithWrapper()

      expect(result.current.showRegisterSuccess).toBe(false)
    })

    it('should start with loading false', () => {
      const { result } = renderHookWithWrapper()

      expect(result.current.loading).toBe(false)
    })
  })

  describe('showRegisterSuccess and setShowRegisterSuccess', () => {
    it('should update showRegisterSuccess when setShowRegisterSuccess is called', () => {
      const { result } = renderHookWithWrapper()

      expect(result.current.showRegisterSuccess).toBe(false)

      act(() => {
        result.current.setShowRegisterSuccess(true)
      })

      expect(result.current.showRegisterSuccess).toBe(true)

      act(() => {
        result.current.setShowRegisterSuccess(false)
      })

      expect(result.current.showRegisterSuccess).toBe(false)
    })
  })

  describe('login function', () => {
    it('should authenticate user with provided email', async () => {
      const { result } = renderHookWithWrapper()

      const loginData: LoginType = {
        email: 'test@example.com',
        password: 'password123'
      }

      await act(async () => {
        await result.current.login(loginData)
      })

      expect(result.current.user).not.toBeNull()
      expect(result.current.user?.email).toBe('test@example.com')
      expect(result.current.user?.name).toBe('Bia')
      expect(result.current.isAuthenticated).toBe(true)
    })

    it('should set mocked user data after login', async () => {
      const { result } = renderHookWithWrapper()

      const loginData: LoginType = {
        email: 'test@example.com',
        password: 'password123'
      }

      await act(async () => {
        await result.current.login(loginData)
      })

      expect(result.current.user).toEqual({
        name: 'Bia',
        email: 'test@example.com',
        cpf: '123.456.789-10',
        phone: '92912345678',
        birthDate: '30/01/1999'
      })
    })
  })

  describe('register function', () => {
    it('should register and log in user with session', async () => {
      const { result } = renderHookWithWrapper()

      const registerData: RegisterType = {
        userData: mockUserData,
        password: 'password123'
      }

      await act(async () => {
        await result.current.register(registerData)
      })

      expect(result.current.user).not.toBeNull()
      expect(result.current.user?.email).toBe(mockUserData.email)
      expect(result.current.isAuthenticated).toBe(true)
    })

    it('should update isAuthenticated to true after registration', async () => {
      const { result } = renderHookWithWrapper()

      expect(result.current.isAuthenticated).toBe(false)

      const registerData: RegisterType = {
        userData: mockUserData,
        password: 'password123'
      }

      await act(async () => {
        await result.current.register(registerData)
      })

      expect(result.current.isAuthenticated).toBe(true)
    })
  })

  describe('loading state', () => {
    it('should be false after login completes', async () => {
      const { result } = renderHookWithWrapper()

      await act(async () => {
        await result.current.login({
          email: 'test@example.com',
          password: 'password123'
        })
      })

      expect(result.current.loading).toBe(false)
    })

    it('should be false after register completes', async () => {
      const { result } = renderHookWithWrapper()

      await act(async () => {
        await result.current.register({
          userData: mockUserData,
          password: 'password123'
        })
      })

      expect(result.current.loading).toBe(false)
    })
  })

  describe('logout function', () => {
    it('should clear user data', async () => {
      const { result } = renderHookWithWrapper()

      const loginData: LoginType = {
        email: 'test@example.com',
        password: 'password123'
      }

      await act(async () => {
        await result.current.login(loginData)
      })

      expect(result.current.user).not.toBeNull()

      await act(async () => {
        await result.current.logout()
      })

      expect(result.current.user).toBeNull()
      expect(result.current.isAuthenticated).toBe(false)
    })
  })

  describe('complete authentication flow', () => {
    it('should handle login, logout and new login correctly', async () => {
      const { result } = renderHookWithWrapper()

      await act(async () => {
        await result.current.login({
          email: 'user1@example.com',
          password: '123'
        })
      })
      expect(result.current.isAuthenticated).toBe(true)
      expect(result.current.user?.email).toBe('user1@example.com')

      await act(async () => {
        await result.current.logout()
      })
      expect(result.current.isAuthenticated).toBe(false)

      await act(async () => {
        await result.current.login({
          email: 'user2@example.com',
          password: '456'
        })
      })
      expect(result.current.isAuthenticated).toBe(true)
      expect(result.current.user?.email).toBe('user2@example.com')
    })
  })

  describe('provider rendering', () => {
    it('should render children correctly', () => {
      render(
        <AuthProvider>
          <div>Child content</div>
        </AuthProvider>
      )

      expect(screen.getByText(/child content/i)).toBeInTheDocument()
    })
  })
})

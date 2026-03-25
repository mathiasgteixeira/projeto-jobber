import { DATA_TESTID } from '@/shared/lib/constants'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Auth from './page'

jest.mock('@/shared/components/layout', () => ({
  ...jest.requireActual('@/shared/components/layout'),
  JobberLogo: () => (
    <div data-testid={DATA_TESTID.JOBBER_LOGO}> jobber logo! </div>
  )
}))

const pushMock = jest.fn()
const usePathnameMock = jest.fn()
const getMock = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
  usePathname: () => usePathnameMock(),
  useSearchParams: () => ({ get: getMock })
}))

const mockLogin = jest.fn()
const mockUseAuthContext = jest.fn()

jest.mock('@/features/auth', () => ({
  TabType: { LOGIN: 'login', REGISTER: 'register' },
  RegisterStepType: { FIRST: 1, SECOND: 2 },
  useAuthContext: () => mockUseAuthContext(),
  LoginTab: () => <div data-testid={DATA_TESTID.LOGIN_TAB}>login tab!</div>,
  RegisterTab: () => (
    <div data-testid={DATA_TESTID.REGISTER_TAB}>register tab!</div>
  )
}))

describe('AuthPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    getMock.mockReturnValue(null)
    mockUseAuthContext.mockReturnValue({
      login: mockLogin,
      user: null,
      isAuthenticated: false,
      showRegisterSuccess: false
    })
  })

  const renderComp = () => render(<Auth />)

  it('should match snapshot', () => {
    const { container } = renderComp()
    expect(container).toMatchSnapshot()
  })

  it('should render jobber logo', () => {
    renderComp()
    expect(screen.getByTestId(DATA_TESTID.JOBBER_LOGO)).toBeInTheDocument()
  })

  it('should render copy text correctly', () => {
    renderComp()
    expect(
      screen.getByText(
        /acesse sua conta ou crie uma nova para contratar ou trabalhar/i
      )
    ).toBeInTheDocument()
  })

  it('should change tab when clicking on register tab', async () => {
    const user = userEvent.setup()
    renderComp()

    const registerTab = screen.getByRole('tab', { name: /criar conta/i })
    await user.click(registerTab)

    expect(registerTab).toHaveAttribute('data-state', 'active')
  })

  it('should change tab when clicking on login tab', async () => {
    const user = userEvent.setup()
    renderComp()

    const registerTab = screen.getByRole('tab', { name: /criar conta/i })
    const loginTab = screen.getByRole('tab', { name: /entrar/i })

    await user.click(registerTab)
    await user.click(loginTab)

    expect(loginTab).toHaveAttribute('data-state', 'active')
  })

  it('should render login tab correctly', () => {
    renderComp()

    const loginTab = screen.getByTestId(DATA_TESTID.LOGIN_TAB)
    expect(loginTab).toBeInTheDocument()
  })

  it('should render register tab correctly', () => {
    renderComp()

    const registerTab = screen.getByTestId(DATA_TESTID.REGISTER_TAB)
    expect(registerTab).toBeInTheDocument()
  })

  describe('when showRegisterSuccess is true', () => {
    beforeEach(() => {
      mockUseAuthContext.mockReturnValue({
        login: mockLogin,
        user: null,
        isAuthenticated: false,
        showRegisterSuccess: true
      })
    })

    it('should render success page with title', () => {
      renderComp()

      expect(
        screen.getByRole('heading', { name: /conta criada com sucesso/i })
      ).toBeInTheDocument()
    })

    it('should render success page with welcome message', () => {
      renderComp()

      expect(
        screen.getByText(
          /bem-vindo ao jobber! agora você pode explorar serviços disponíveis ou criar seus próprios anúncios/i
        )
      ).toBeInTheDocument()
    })

    it('should render button to go to services', () => {
      renderComp()

      expect(
        screen.getByRole('button', {
          name: /ir para serviços disponíveis/i
        })
      ).toBeInTheDocument()
    })

    it('should redirect to /services when clicking the button', async () => {
      const user = userEvent.setup()
      renderComp()

      const button = screen.getByRole('button', {
        name: /ir para serviços disponíveis/i
      })
      await user.click(button)

      expect(pushMock).toHaveBeenCalledWith('/services')
    })

    it('should not render login or register tabs', () => {
      renderComp()

      expect(
        screen.queryByTestId(DATA_TESTID.LOGIN_TAB)
      ).not.toBeInTheDocument()
      expect(
        screen.queryByTestId(DATA_TESTID.REGISTER_TAB)
      ).not.toBeInTheDocument()
    })
  })
})

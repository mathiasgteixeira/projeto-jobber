import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DATA_TESTID } from '@/shared/lib/constants'
import { Header } from './header'
import type { UserDropdownMenuProps } from './header'

const mockUsePathname = jest.fn()

jest.mock('next/navigation', () => ({
  usePathname: () => mockUsePathname()
}))

jest.mock('@/features/services', () => ({
  BackButton: () => <button type="button">Voltar</button>
}))

jest.mock('../login-button', () => ({
  LoginButton: ({ onClick }: { onClick: () => void }) => (
    <button data-testid={DATA_TESTID.LOGIN_BUTTON} onClick={onClick}>
      login button!
    </button>
  )
}))

jest.mock('../user-dropdown-menu', () => ({
  UserDropdownMenu: (props: UserDropdownMenuProps) => (
    <button
      data-testid={DATA_TESTID.USER_DROPDOWN_MENU}
      onClick={props.onAvatarClick}
    >
      user dropdown menu!
    </button>
  )
}))

const defaultAuth = {
  user: null as { name: string } | null,
  isAuthenticated: false
}

const mockUser = { name: 'Maria Silva' }

describe('Header', () => {
  const onLoginClick = jest.fn()
  const onSearch = jest.fn()
  const onCreateService = jest.fn()
  const onMyServices = jest.fn()
  const onAvatarClick = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    mockUsePathname.mockReturnValue('/')
  })

  const renderComp = (props = {}) => {
    return render(
      <Header
        auth={defaultAuth}
        onLoginClick={onLoginClick}
        onSearch={onSearch}
        onCreateService={onCreateService}
        onMyServices={onMyServices}
        onAvatarClick={onAvatarClick}
        {...props}
      />
    )
  }

  it('should match snapshot when not authenticated', () => {
    const { container } = renderComp()
    expect(container).toMatchSnapshot()
  })

  it('should render logo correctly', () => {
    renderComp()

    const logo = screen.getByAltText(
      /logotipo circular do jobber em cor verde escuro/i
    )
    expect(logo).toBeInTheDocument()
  })

  it('should call onLogoClick when logo is clicked', async () => {
    const user = userEvent.setup()
    const onLogoClick = jest.fn()
    renderComp({ onLogoClick })

    const logoButton = screen.getByRole('button', { name: /ir para serviços/i })
    await user.click(logoButton)

    expect(onLogoClick).toHaveBeenCalledTimes(1)
  })

  it('should render login button when not authenticated', () => {
    renderComp()

    const loginButtons = screen.getAllByRole('button', {
      name: /login button!/i
    })
    expect(loginButtons.length).toBeGreaterThanOrEqual(1)
    expect(loginButtons[0]).toBeInTheDocument()
  })

  it('should call onLoginClick when login button is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const loginButton = screen.getAllByRole('button', {
      name: /login button!/i
    })[0]
    await user.click(loginButton)

    expect(onLoginClick).toHaveBeenCalledTimes(1)
  })

  describe('when authenticated', () => {
    const authenticatedAuth = { user: mockUser, isAuthenticated: true }

    it('should match snapshot when authenticated', () => {
      const { container } = renderComp({ auth: authenticatedAuth })
      expect(container).toMatchSnapshot()
    })

    it('should render search input with placeholder', () => {
      renderComp({ auth: authenticatedAuth })

      const searchInputs = screen.getAllByPlaceholderText(/buscar serviços/i)
      expect(searchInputs.length).toBeGreaterThanOrEqual(1)
      expect(searchInputs[0]).toBeInTheDocument()
    })

    it('should render Criar serviço button', () => {
      renderComp({ auth: authenticatedAuth })

      expect(
        screen.getByRole('button', { name: /criar serviço/i })
      ).toBeInTheDocument()
    })

    it('should call onCreateService when Criar serviço is clicked', async () => {
      const user = userEvent.setup()
      renderComp({ auth: authenticatedAuth })

      await user.click(screen.getByRole('button', { name: /criar serviço/i }))

      expect(onCreateService).toHaveBeenCalledTimes(1)
    })

    it('should call onSearch when pressing Enter in search input', async () => {
      const user = userEvent.setup()
      renderComp({ auth: authenticatedAuth })

      const searchInput = screen.getAllByLabelText(/buscar serviços/i)[0]
      await user.type(searchInput, 'eletricista')
      await user.keyboard('{Enter}')

      expect(onSearch).toHaveBeenCalled()
      expect(onSearch).toHaveBeenLastCalledWith('eletricista')
    })

    it('should not render login button when authenticated', () => {
      renderComp({ auth: authenticatedAuth })

      expect(
        screen.queryByTestId(DATA_TESTID.LOGIN_BUTTON)
      ).not.toBeInTheDocument()
    })

    it('should render mobile search when authenticated', () => {
      renderComp({ auth: authenticatedAuth })

      const searchInputs = screen.getAllByPlaceholderText(/buscar serviços/i)
      expect(searchInputs.length).toBe(2)
    })
  })

  describe('UserDropdownMenu', () => {
    const authenticatedAuth = { user: mockUser, isAuthenticated: true }

    it('should render user dropdown menu', () => {
      renderComp({ auth: authenticatedAuth })

      const userDropdownMenus = screen.getAllByTestId(
        DATA_TESTID.USER_DROPDOWN_MENU
      )
      expect(userDropdownMenus.length).toBeGreaterThanOrEqual(1)
      expect(userDropdownMenus[0]).toBeInTheDocument()
    })
  })

  describe('when in resume preview', () => {
    beforeEach(() => {
      mockUsePathname.mockReturnValue('/profile/resume/preview')
    })

    it('should render only BackButton (Voltar)', () => {
      renderComp()

      expect(
        screen.getByRole('button', { name: /voltar/i })
      ).toBeInTheDocument()
      expect(
        screen.queryByAltText(/logotipo circular do jobber/i)
      ).not.toBeInTheDocument()
      expect(
        screen.queryByPlaceholderText(/buscar serviços/i)
      ).not.toBeInTheDocument()
    })

    it('should match snapshot', () => {
      const { container } = renderComp()
      expect(container).toMatchSnapshot()
    })
  })
})

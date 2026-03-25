import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DATA_TESTID } from '@/shared/lib/constants'
import { UserDropdownMenu } from './user-dropdown-menu'

const mockUser = { name: 'João Silva' }

describe('UserDropdownMenu', () => {
  const onAvatarClick = jest.fn()
  const onMyServices = jest.fn()
  const onLogout = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComp = (props = {}) => {
    return render(
      <UserDropdownMenu
        user={mockUser}
        onAvatarClick={onAvatarClick}
        onMyServices={onMyServices}
        onLogout={onLogout}
        {...props}
      />
    )
  }

  it('should match snapshot', () => {
    const { container } = renderComp()
    expect(container).toMatchSnapshot()
  })

  it('should render the dropdown trigger button', () => {
    renderComp()

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    expect(trigger).toBeInTheDocument()
  })

  it('should display user initials correctly', () => {
    renderComp()

    expect(screen.getByText('JS')).toBeInTheDocument()
  })

  it('should display "U" when user is null', () => {
    renderComp({ user: null })

    expect(screen.getByText('U')).toBeInTheDocument()
  })

  it('should display only first two initials for long names', () => {
    renderComp({ user: { name: 'Maria Eduarda Silva Santos' } })

    expect(screen.getByText('ME')).toBeInTheDocument()
  })

  it('should open dropdown menu when trigger is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    await user.click(trigger)

    expect(screen.getByText('Minha Conta')).toBeInTheDocument()
  })

  it('should render all menu items when opened', async () => {
    const user = userEvent.setup()
    renderComp()

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    await user.click(trigger)

    expect(screen.getByText('Minha Conta')).toBeInTheDocument()
    expect(screen.getByText('Meu Perfil')).toBeInTheDocument()
    expect(screen.getByText('Meus Serviços')).toBeInTheDocument()
    expect(screen.getByText('Sair')).toBeInTheDocument()
  })

  it('should call onAvatarClick when "Meu Perfil" is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    await user.click(trigger)

    const profileMenuItem = screen.getByText('Meu Perfil')
    await user.click(profileMenuItem)

    expect(onAvatarClick).toHaveBeenCalledTimes(1)
  })

  it('should call onMyServices when "Meus Serviços" is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    await user.click(trigger)

    const myServicesMenuItem = screen.getByText('Meus Serviços')
    await user.click(myServicesMenuItem)

    expect(onMyServices).toHaveBeenCalledTimes(1)
  })

  it('should call onLogout when "Sair" is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    await user.click(trigger)

    const logoutMenuItem = screen.getByText('Sair')
    await user.click(logoutMenuItem)

    expect(onLogout).toHaveBeenCalledTimes(1)
  })

  it('should not crash when callbacks are not provided', async () => {
    const user = userEvent.setup()
    render(<UserDropdownMenu user={mockUser} />)

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    await user.click(trigger)

    const profileMenuItem = screen.getByText('Meu Perfil')

    await expect(async () => {
      await user.click(profileMenuItem)
    }).not.toThrow()
  })

  it('should have correct styling classes on trigger button', () => {
    renderComp()

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    expect(trigger).toHaveClass('outline-none', 'rounded-full')
  })

  it('should have avatar with correct classes', () => {
    const { container } = renderComp()

    const avatar = container.querySelector('[data-slot="avatar"]')
    expect(avatar).toBeInTheDocument()
    expect(avatar).toHaveClass('h-10', 'w-10', 'bg-primary')
  })

  it('should display logout menu item with red text', async () => {
    const user = userEvent.setup()
    renderComp()

    const trigger = screen.getByTestId(DATA_TESTID.USER_DROPDOWN_MENU)
    await user.click(trigger)

    const logoutMenuItem = screen.getByText('Sair').closest('div')
    expect(logoutMenuItem).toHaveClass('text-red-600')
  })
})

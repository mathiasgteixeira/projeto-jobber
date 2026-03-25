import { render, screen } from '@testing-library/react'
import { LoginButton } from './login-button'

describe('LoginButton', () => {
  const renderComp = () => {
    const onClick = () => console.log('login!')
    return render(<LoginButton onClick={onClick} />)
  }

  it('should match snapshot', () => {
    const { container } = renderComp()
    expect(container).toMatchSnapshot()
  })

  it('should render login button correctly', () => {
    renderComp()

    const loginButton = screen.getByRole('button', { name: /entrar/i })
    expect(loginButton).toBeInTheDocument()
  })
})

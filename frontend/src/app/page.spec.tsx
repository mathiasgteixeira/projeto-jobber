import { DATA_TESTID } from '@/shared/lib/constants'
import { render, screen } from '@testing-library/react'
import Home from './page'

const replaceMock = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: replaceMock })
}))

jest.mock('@/features/auth', () => ({
  useAuthContext: () => ({
    isAuthenticated: false,
    isAuthInitialized: true
  })
}))

jest.mock('@/features/landing', () => ({
  LandingPage: () => (
    <div data-testid={DATA_TESTID.LANDING_PAGE}>landing page!</div>
  )
}))

describe('Home', () => {
  const renderComp = () => render(<Home />)

  it('should render the LP container', () => {
    renderComp()
    expect(screen.getByTestId(DATA_TESTID.LANDING_PAGE)).toBeInTheDocument()
  })
})

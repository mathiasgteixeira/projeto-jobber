import { RegisterStepType } from '@/features/auth/enums'
import { ProgressIndicator } from './progress-indicator'
import { render, screen } from '@testing-library/react'

describe('ProgressIndicator', () => {
  const renderComp = ({
    registerStep = RegisterStepType.FIRST
  }: {
    registerStep?: RegisterStepType
  } = {}) => render(<ProgressIndicator registerStep={registerStep} />)

  const assertCommonClassNames = (element: HTMLElement) => {
    expect(element).toHaveClass('w-8 h-8')
    expect(element).toHaveClass('rounded-full')
    expect(element).toHaveClass('flex items-center justify-center')
    expect(element).toHaveClass('text-sm font-semibold')
  }

  it('should match snapshot', () => {
    const { container } = renderComp()
    expect(container).toMatchSnapshot()
  })

  describe('First Step', () => {
    it('should render first step correctly', () => {
      renderComp()

      const firstStep = screen.getByText(RegisterStepType.FIRST)
      expect(firstStep).toBeInTheDocument()
    })

    it('should render first step with correctly classes', () => {
      renderComp()

      const firstStepElement = screen.getByText(RegisterStepType.FIRST)
      assertCommonClassNames(firstStepElement)
      expect(firstStepElement).toHaveClass('bg-primary text-white')
    })

    it('should render check icon when step is second', () => {
      renderComp({ registerStep: RegisterStepType.SECOND })

      const checkIcon = screen.getByText('✓')
      expect(checkIcon).toBeInTheDocument()
    })
  })

  describe('Second step', () => {
    it('should render second step correctly', () => {
      renderComp()

      const secondStep = screen.getByText(RegisterStepType.SECOND)
      expect(secondStep).toBeInTheDocument()
    })

    it('should render second step with correctly classes', () => {
      renderComp()

      const secondStepElement = screen.getByText(RegisterStepType.SECOND)
      assertCommonClassNames(secondStepElement)
      expect(secondStepElement).toHaveClass('bg-gray-200 text-gray-500')
    })
  })
})

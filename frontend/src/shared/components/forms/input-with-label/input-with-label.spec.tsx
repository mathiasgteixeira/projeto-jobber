import { render, screen } from '@testing-library/react'
import { useFormContext } from 'react-hook-form'
import { InputWithLabel } from './input-with-label'

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn()
}))

describe('InputWithLabel', () => {
  const registerMock = jest.fn()

  beforeEach(() => {
    ;(useFormContext as jest.Mock).mockReturnValue({
      register: registerMock
    })
  })

  const renderComp = () => {
    const props = {
      type: 'test type',
      label: 'test label',
      placeholder: 'hi! im a placeholder!',
      required: true
    }
    return render(<InputWithLabel {...props} />)
  }

  it('should match snapshot', () => {
    const { container } = renderComp()

    expect(container).toMatchSnapshot()
  })

  it('should render input with label correctly', () => {
    renderComp()

    const label = screen.getByText(/test label/i)
    const placeHolder = screen.getByPlaceholderText(/hi! im a placeholder!/i)
    const input = screen.getByLabelText(/test label/i)

    expect(label).toBeInTheDocument()
    expect(placeHolder).toBeInTheDocument()
    expect(input).toBeInTheDocument()
    expect(registerMock).toHaveBeenCalledWith('test type')
  })
})

import { act, render, screen, waitFor } from '@testing-library/react'
import { useForm } from 'react-hook-form'
import React from 'react'

import type { MaskHook } from './types'
import { MaskedInput } from './masked-input'

type TestFormData = {
  maskedValue: string
}

const createMockMask = (
  initialValue = ''
): {
  mask: MaskHook
  triggerOnAccept: (value: string) => void
} => {
  let maskValue = initialValue
  let onAcceptCallback: ((value: string) => void) | undefined
  const mockRef = React.createRef<HTMLInputElement>()
  const setValue = jest.fn((newValue: string) => {
    maskValue = newValue
  })

  const mask: MaskHook = (initial, onAccept) => {
    if (onAccept) onAcceptCallback = onAccept
    return {
      ref: mockRef as React.MutableRefObject<HTMLInputElement | null>,
      value: maskValue,
      setValue,
      unmaskedValue: maskValue.replace(/\D/g, ''),
      setUnmaskedValue: jest.fn()
    }
  }

  return {
    mask,
    triggerOnAccept: (value: string) => {
      maskValue = value
      onAcceptCallback?.(value)
    }
  }
}

const TestWrapper = ({
  mask,
  label = 'test label',
  validateInput
}: {
  mask: MaskHook
  label?: string
  validateInput?: (value: string) => true | string
}) => {
  const methods = useForm<TestFormData>({
    defaultValues: {
      maskedValue: ''
    },
    mode: 'onChange',
    reValidateMode: 'onChange'
  })

  return (
    <div>
      <MaskedInput
        label={label}
        mask={mask}
        methods={methods}
        fieldName="maskedValue"
        validateInput={validateInput}
      />
      <span data-testid="form-value">{methods.watch('maskedValue')}</span>
      <button type="submit" disabled={!methods.formState.isValid}>
        click me to submit
      </button>
    </div>
  )
}

describe('MaskedInput', () => {
  const renderComp = ({
    label = 'test label',
    mask,
    validateInput
  }: {
    label?: string
    mask: MaskHook
    validateInput?: (value: string) => true | string
  }) => {
    return render(
      <TestWrapper label={label} mask={mask} validateInput={validateInput} />
    )
  }

  it('should render with label', () => {
    const { mask } = createMockMask()
    renderComp({ label: 'Phone Number', mask })

    expect(screen.getByText('Phone Number')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('should render input field with correct attributes', () => {
    const { mask } = createMockMask()
    renderComp({ mask })

    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('name', 'maskedValue')
    expect(input).toHaveAttribute('type', 'text')
  })

  it('should update form value when mask calls onAccept', async () => {
    const { mask, triggerOnAccept } = createMockMask()
    renderComp({ mask })

    await act(() => {
      triggerOnAccept('1234567890')
    })

    await waitFor(() => {
      expect(screen.getByTestId('form-value')).toHaveTextContent('1234567890')
    })
  })

  it('should validate input with underscores and disable submit', async () => {
    const { mask, triggerOnAccept } = createMockMask()
    renderComp({ mask })

    await act(() => {
      triggerOnAccept('(12) 3456_')
    })

    const submitButton = screen.getByRole('button', {
      name: /click me to submit/i
    })
    expect(submitButton).toBeDisabled()
  })

  it('should validate complete input and enable submit', async () => {
    const { mask, triggerOnAccept } = createMockMask()
    renderComp({ mask })

    await act(() => {
      triggerOnAccept('(12) 34567-8901')
    })

    await waitFor(() => {
      const submitButton = screen.getByRole('button', {
        name: /click me to submit/i
      })
      expect(submitButton).toBeEnabled()
    })
  })

  it('should handle ref correctly', () => {
    const mockRef = React.createRef<HTMLInputElement>()
    const mask: MaskHook = () => ({
      ref: mockRef as React.MutableRefObject<HTMLInputElement | null>,
      value: '',
      setValue: jest.fn(),
      unmaskedValue: '',
      setUnmaskedValue: jest.fn()
    })

    renderComp({ mask })

    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
  })

  it('should display form value after mask calls onAccept', async () => {
    const { mask, triggerOnAccept } = createMockMask()
    renderComp({ mask })

    await act(() => {
      triggerOnAccept('(12) 34567-8901')
    })

    await waitFor(() => {
      expect(screen.getByTestId('form-value')).toHaveTextContent(
        '(12) 34567-8901'
      )
    })
  })

  it('should update form value when mask value changes', async () => {
    const { mask, triggerOnAccept } = createMockMask()
    renderComp({ mask })

    await act(() => {
      triggerOnAccept('(12) 34567-8901')
    })

    await waitFor(() => {
      expect(screen.getByTestId('form-value')).toHaveTextContent(
        '(12) 34567-8901'
      )
    })
  })

  describe('validateInput', () => {
    it('should call validateInput when provided', async () => {
      const { mask, triggerOnAccept } = createMockMask()
      const validateInput = jest.fn().mockReturnValue(true)

      renderComp({ mask, validateInput })

      await act(() => {
        triggerOnAccept('1234567890')
      })

      await waitFor(() => {
        expect(validateInput).toHaveBeenCalledWith('1234567890')
      })
    })

    it('should display error returned by validateInput', async () => {
      const { mask, triggerOnAccept } = createMockMask()
      const validateInput = jest.fn().mockReturnValue('Invalid input')

      renderComp({ mask, validateInput })

      await act(() => {
        triggerOnAccept('1234567890')
      })

      expect(await screen.findByText('Invalid input')).toBeInTheDocument()
    })

    it('should not show error when validateInput returns true', async () => {
      const { mask, triggerOnAccept } = createMockMask()
      const validateInput = jest.fn().mockReturnValue(true)

      renderComp({ mask, validateInput })

      await act(() => {
        triggerOnAccept('1234567890')
      })

      await waitFor(() => {
        expect(screen.queryByText('Invalid input')).not.toBeInTheDocument()
      })
    })
  })
})

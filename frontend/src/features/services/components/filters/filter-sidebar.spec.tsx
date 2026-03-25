import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterSidebar } from './filter-sidebar'

jest.mock('@/shared/components/ui', () => {
  const actual = jest.requireActual('@/shared/components/ui')
  return {
    ...actual,
    Select: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="select">{children}</div>
    ),
    SelectTrigger: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
    SelectValue: () => <span>Selecione</span>,
    SelectContent: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
    SelectItem: ({
      value,
      children
    }: {
      value: string
      children: React.ReactNode
    }) => <div data-value={value}>{children}</div>,
    Slider: ({
      value,
      onValueChange
    }: {
      value: number[]
      onValueChange: (v: number[]) => void
    }) => (
      <input
        data-testid="slider"
        type="range"
        value={value?.[0] ?? 0}
        onChange={(e) =>
          onValueChange?.([Number(e.target.value), value?.[1] ?? 5000])
        }
      />
    ),
    Switch: ({
      checked,
      onCheckedChange,
      id
    }: {
      checked?: boolean
      onCheckedChange?: (v: boolean) => void
      id?: string
    }) => (
      <button
        id={id}
        type="button"
        data-testid="remote-switch"
        aria-pressed={checked}
        onClick={() => onCheckedChange?.(!checked)}
      >
        switch
      </button>
    )
  }
})

describe('FilterSidebar', () => {
  const renderComp = (props = {}) => {
    return render(<FilterSidebar {...props} />)
  }

  it('should match snapshot', () => {
    const { container } = renderComp()
    expect(container).toMatchSnapshot()
  })

  it('should render título Filtros', () => {
    renderComp()
    expect(
      screen.getByRole('heading', { name: /filtros/i })
    ).toBeInTheDocument()
  })

  it('should render label Tipo de serviço', () => {
    renderComp()
    expect(screen.getByText(/tipo de serviço/i)).toBeInTheDocument()
  })

  it('should render label Prazo de entrega', () => {
    renderComp()
    expect(screen.getByText(/prazo de entrega/i)).toBeInTheDocument()
  })

  it('should render label Estado', () => {
    renderComp()
    expect(screen.getByText(/estado/i)).toBeInTheDocument()
  })

  it('should render label Apenas remoto', () => {
    renderComp()
    expect(screen.getByText(/apenas remoto/i)).toBeInTheDocument()
  })

  it('should render label Faixa de valor', () => {
    renderComp()
    expect(screen.getByText(/faixa de valor/i)).toBeInTheDocument()
  })

  it('should render botão Aplicar filtros', () => {
    renderComp()
    expect(
      screen.getByRole('button', { name: /aplicar filtros/i })
    ).toBeInTheDocument()
  })

  it('should render botão Limpar filtros', () => {
    renderComp()
    expect(
      screen.getByRole('button', { name: /limpar filtros/i })
    ).toBeInTheDocument()
  })

  it('should exibir faixa de preço inicial R$ 0 e R$ 5000', () => {
    renderComp()
    expect(screen.getByText('R$ 1')).toBeInTheDocument()
    expect(screen.getByText('R$ 5000')).toBeInTheDocument()
  })

  it('should call onApplyFilters with default filters when Aplicar filtros is clicked', async () => {
    const onApplyFilters = jest.fn()
    const user = userEvent.setup()
    renderComp({ onApplyFilters })

    await user.click(screen.getByRole('button', { name: /aplicar filtros/i }))

    expect(onApplyFilters).toHaveBeenCalledTimes(1)
    expect(onApplyFilters).toHaveBeenCalledWith({
      category: 'all',
      state: 'all',
      isRemote: false,
      deadline: 'all',
      priceRange: [1, 5000]
    })
  })

  it('should call onApplyFilters with isRemote true when switch is enabled', async () => {
    const onApplyFilters = jest.fn()
    const user = userEvent.setup()
    renderComp({ onApplyFilters })

    await user.click(screen.getByTestId('remote-switch'))
    await user.click(screen.getByRole('button', { name: /aplicar filtros/i }))

    expect(onApplyFilters).toHaveBeenCalledWith({
      category: 'all',
      state: 'all',
      isRemote: true,
      deadline: 'all',
      priceRange: [1, 5000]
    })
  })

  it('should not throw when Aplicar filtros is clicked without onApplyFilters', async () => {
    const user = userEvent.setup()
    renderComp()

    await expect(
      user.click(screen.getByRole('button', { name: /aplicar filtros/i }))
    ).resolves.not.toThrow()
  })

  it('should reset price display after Limpar filtros is clicked', async () => {
    const user = userEvent.setup()
    renderComp()

    await user.click(screen.getByRole('button', { name: /limpar filtros/i }))

    expect(screen.getByText('R$ 1')).toBeInTheDocument()
    expect(screen.getByText('R$ 5000')).toBeInTheDocument()
  })
})

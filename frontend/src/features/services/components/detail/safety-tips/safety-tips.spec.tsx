import { render, screen } from '@testing-library/react'
import { SafetyTips } from './safety-tips'

describe('SafetyTips', () => {
  it('should render heading Dicas de segurança', () => {
    render(<SafetyTips />)
    expect(
      screen.getByRole('heading', { name: /dicas de segurança/i })
    ).toBeInTheDocument()
  })

  it('should render all three safety tips', () => {
    render(<SafetyTips />)
    expect(
      screen.getByText(/nunca aceite pagamentos fora da plataforma jobber/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/mantenha toda a comunicação dentro do chat oficial/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/não compartilhe dados bancários ou pessoais sensíveis/i)
    ).toBeInTheDocument()
  })

  it('should render tips in a list', () => {
    render(<SafetyTips />)
    const list = screen.getByRole('list')
    expect(list).toBeInTheDocument()
    expect(list.querySelectorAll('li')).toHaveLength(3)
  })
})

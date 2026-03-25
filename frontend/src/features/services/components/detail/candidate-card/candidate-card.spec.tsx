import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CandidateCard } from './candidate-card'
import type { ServiceCandidature } from '@/features/services/types'
import { mockCandidateWithUser, mockCandidateWithoutUser } from './mocks'

describe('CandidateCard', () => {
  const renderComp = (
    candidateProps: ServiceCandidature,
    onSelectProps: { onSelect: (candidate: ServiceCandidature) => void } = {
      onSelect: jest.fn()
    }
  ) =>
    render(
      <CandidateCard
        candidate={candidateProps}
        onSelect={onSelectProps.onSelect}
        onViewProfile={jest.fn()}
      />
    )

  it('should render candidate name from user', () => {
    renderComp(mockCandidateWithUser)

    const candidateName = screen.getByText('Ana Costa')
    expect(candidateName).toBeInTheDocument()
  })

  it('should render fallback "Candidato" when no name', () => {
    renderComp(mockCandidateWithoutUser)

    const candidateName = screen.getByText('Candidato')
    expect(candidateName).toBeInTheDocument()
  })

  it('should render Selecionar button', () => {
    renderComp(mockCandidateWithUser)
    const selectButton = screen.getByRole('button', { name: /selecionar/i })
    expect(selectButton).toBeInTheDocument()
  })

  it('should call onSelect with candidate when Selecionar is clicked', async () => {
    const onSelect = jest.fn()
    const user = userEvent.setup()
    renderComp(mockCandidateWithUser, { onSelect })

    const selectButton = screen.getByRole('button', { name: /selecionar/i })
    await user.click(selectButton)
    expect(onSelect).toHaveBeenCalledWith(mockCandidateWithUser)
  })
})

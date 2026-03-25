import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Candidates } from './candidates'
import type { ServiceCandidature } from '@/features/services/types'
import { mockCandidatures } from './mocks'

const noCandidatesMessage = 'Nenhum candidato ainda.'

describe('Candidates', () => {
  const renderComp = (
    candidaturesProps: ServiceCandidature[],
    noCandidatesMessageProps: string,
    onSelectCandidateProps: (candidate: ServiceCandidature) => void
  ) =>
    render(
      <Candidates
        candidatures={candidaturesProps}
        noCandidatesMessage={noCandidatesMessageProps}
        onSelectCandidate={onSelectCandidateProps}
        onViewProfile={jest.fn()}
      />
    )
  it('should render title with count 0 when no candidatures', () => {
    renderComp([], noCandidatesMessage, jest.fn())

    const title = screen.getByRole('heading', { name: /candidatos \(0\)/i })
    expect(title).toBeInTheDocument()
  })

  it('should render no candidates message when empty', () => {
    renderComp([], noCandidatesMessage, jest.fn())

    const noCandidatesMessageText = screen.getByText(noCandidatesMessage)
    expect(noCandidatesMessageText).toBeInTheDocument()
  })

  it('should render title with count and candidate cards when has candidatures', () => {
    renderComp(mockCandidatures, noCandidatesMessage, jest.fn())

    const header = screen.getByRole('heading', { name: /candidatos \(1\)/i })
    expect(header).toBeInTheDocument()

    const candidateName = screen.getByText('Ana Costa')
    expect(candidateName).toBeInTheDocument()

    const selectButton = screen.getByRole('button', { name: /selecionar/i })
    expect(selectButton).toBeInTheDocument()
  })

  it('should call onSelectCandidate with candidate when Selecionar is clicked', async () => {
    const onSelectCandidate = jest.fn()
    const user = userEvent.setup()
    renderComp(mockCandidatures, noCandidatesMessage, onSelectCandidate)

    const selectButton = screen.getByRole('button', { name: /selecionar/i })
    await user.click(selectButton)

    expect(onSelectCandidate).toHaveBeenCalledWith(mockCandidatures[0])
  })
})

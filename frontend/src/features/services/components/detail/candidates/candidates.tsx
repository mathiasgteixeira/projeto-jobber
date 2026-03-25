import type { ServiceCandidature } from '@/features/services/types'
import { CandidateCard } from '../candidate-card'

export type CandidatesProps = {
  candidatures: ServiceCandidature[]
  noCandidatesMessage: string
  onSelectCandidate: (candidate: ServiceCandidature) => void
  onViewProfile: (id: string) => void
}

export function Candidates(props: CandidatesProps) {
  const {
    candidatures,
    noCandidatesMessage,
    onSelectCandidate,
    onViewProfile
  } = props

  const count = candidatures?.length ?? 0

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-[#0d4a5f]">
        Candidatos ({count})
      </h2>

      {count === 0 ? (
        <p className="text-sm text-gray-500">{noCandidatesMessage}</p>
      ) : (
        <div className="grid gap-4">
          {candidatures?.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              onSelect={onSelectCandidate}
              onViewProfile={onViewProfile}
            />
          ))}
        </div>
      )}
    </div>
  )
}
